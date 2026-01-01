const redis = require("redis")

const client = redis.createClient({
    host: "localhost",
    port: 6379
})


// event listeners

client.on("error", (error) => {
    console.log("Redis Client error occured", error);
})

async function redisDataStructures() {
    try {

        await client.connect()
        // strings-> SET(store a string value), GET(extract the value), MSET(multiple key value pairs a one set), MGET
        await client.set("user:name", "Kiran Katti")

        const name = await client.get("user:name")
        // console.log(name);

        await client.mSet(["user:email", "kiran@gmail.com", "user:age", "60", "user:country", "India"])
        const [email, age, country] = await client.mGet(["user:email", "user:age", "user:country"])

        // console.log(email, age, country);

        // list  -> LPUSH(insert element at begening, RPUSH(add eelement the at end),LRANGE(retrive element from a sperific range), LPOP(remove and redurn first element), RPOP(remove and return last element))

        // await client.lPush("notes", ["node1", "note1", "note3"])

        const extractAllNotes = await client.lRange("notes", 0, -1)
        // console.log(extractAllNotes);

        const firstNotes = await client.lPop("notes")
        // console.log(firstNotes);

        const remainingNotes = await client.lRange("notes", 0, -1)
        // console.log(remainingNotes);


        // sets - SADD(add one or more members),SMEMBERS(will return all element of the set), SISMEMBER(checks specific set existi or not), SREM(this will remove one or more items)

        // await client.sAdd("user:nickname",["ram","john","kiran"])
        // const userNickNames = await client.sMembers("user:nickname")

        // console.log(userNickNames);

        // const isVarunIsOneOfuserNickName = await client.sIsMember("user:nickname","kiran")
        // console.log(isVarunIsOneOfuserNickName);

        // await client.sRem("user:nickname","kiran")

        // const getUpdatedUserName = await client.sMembers("user:nickname")
        // console.log(getUpdatedUserName);



        // sorted sets(mendain the order of score) ZADD(add element to sorted score),ZRANGE,ZRANk, ZREM
        // await client.ZADD("cart", [
        //     {
        //         score: 100,
        //         value: "Card 1"
        //     },
        //     {
        //         score: 150,
        //         value: "Card 2"
        //     },
        //     {
        //         score: 20,
        //         value: "Card 3"
        //     },
        // ])

        // const getTopCartItems = await client.zRange("cart",0,-1)
        // console.log(getTopCartItems);

        // const extractAllCartItemWithScores = await client.zRangeWithScores('cart',0,-1)
        // console.log(extractAllCartItemWithScores);

        // const cartTwoRank = await client.zRank("cart","Card 2")
        // console.log(cartTwoRank);


        // hashes - HSET, HGET, HGETALL, HDEL
        await client.hSet("product:1", {
            name: "product 1",
            description: "Product One description",
            rating: "5"
        })

        const getProductRating = await client.hGet("product:1", "rating")
        console.log(getProductRating);

        const getProductDetails = await client.hGetAll("product:1")
        console.log(getProductDetails);

        await client.hDel("product:1", "rating")
        const updatedProductDetails = await client.hGetAll("product:1")
        console.log(updatedProductDetails);
        


    } catch (error) {
        console.log(error);
    } finally {
        client.quit()
    }
}

redisDataStructures()