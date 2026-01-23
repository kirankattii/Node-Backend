const Post = require('../models/Post')
const logger = require('../utils/logger')
const { validateCreatePost } = require('../utils/validation')


async function invalidatePostCache(req, input) {

    const cachedKey = `post:${input}`

    await req.redisClient.del(cachedKey)

    const keys = await req.redisClient.keys("posts:*")
    if (keys.length > 0) {
        await req.redisClient.del(keys)
    }
}

const createPost = async (req, res) => {
    logger.info("Create Post End point hit")
    try {

        const { error } = validateCreatePost(req.body)

        if (error) {
            logger.warn("Validation Error", error.details[0].message)
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            })
        }


        const { content, mediaIds } = req.body
        const newlyCreatedPost = new Post({
            user: req.user.userId,
            content,
            mediaIds: mediaIds || []
        })

        await newlyCreatedPost.save()
        await invalidatePostCache(req, newlyCreatedPost._id.toString())
        logger.info("post Created successfully", newlyCreatedPost)

        res.status(201).json({
            success: true,
            message: "Post Created SUccessfully"
        })

    } catch (error) {
        logger.error("Error creating Post", error)
        res.status(500).json({
            success: false,
            message: "Error Creating post"
        })
    }
}


const getAllPost = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10
        const startIndex = (page - 1) * limit

        const cacheKey = `posts:${page}:${limit}`;
        const cachedposts = await req.redisClient.get(cacheKey)

        if (cachedposts) {
            return res.json(JSON.parse(cachedposts))
        }

        const posts = await Post.find({}).sort({ createdAt: -1 }).skip(startIndex).limit(limit)

        const totalNoOfPosts = await Post.countDocuments()

        const result = {
            posts,
            currentPage: page,
            totalPages: Math.ceil(totalNoOfPosts / limit),
            totalPosts: totalNoOfPosts
        }

        // save your post in the redis cache
        await req.redisClient.setex(cacheKey, 300, JSON.stringify(result))


        res.json(result)

    } catch (error) {
        logger.error("Error fetching Post", error)
        res.status(500).json({
            success: false,
            message: "Error fetching post"
        })
    }
}

const getPost = async (req, res) => {
    try {
        const postId = req.params.id
        const cacheKey = `post:${postId}`;
        const cachedposts = await req.redisClient.get(cacheKey)

        if (cachedposts) {
            return res.json(JSON.parse(cachedposts))
        }

        const singlePostById = await Post.findById(postId)
        if (!singlePostById) {
            return res.status(404).json({
                message: "post Not Found",
                success: false
            })
        }

        await req.redisClient.setex(cacheKey, 3600, JSON.stringify(singlePostById))



    } catch (error) {
        logger.error("Error fetching post by id", error)
        res.status(500).json({
            success: false,
            message: "Error fetching post by id"
        })
    }
}

const deletePost = async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(
            {
                _id: req.params.id,
                user: req.user.userId
            }
        )

        if (!post) {
            return res.status(404).json({
                message: "post Not Found",
                success: false
            })
        }

        await invalidatePostCache(req,req.params.id)

        res.json({
            message: "Post deleted successfully",
            success: false
        })

    } catch (error) {
        logger.error("Error Deleting Post", error)
        res.status(500).json({
            success: false,
            message: "Error Deleting post"
        })
    }
}


module.exports = { createPost, getAllPost, getPost, deletePost }