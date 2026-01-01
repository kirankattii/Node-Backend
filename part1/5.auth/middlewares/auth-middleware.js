const jwt = require('jsonwebtoken')

const authMiddleware = (req,res,next)=>{

    const authHeader = req.headers['authorization']

    const token = authHeader && authHeader.split(" ")[1]

    if(!token){
        return res.status(401).json({
            success:false,
            message:"Access denied. No Token Provided. Plase login with correct credentials"
        })
    }

    // get the toke info

    try {
        const decodedTokenInfo = jwt.verify(token,process.env.JWT_SECRET_KEY)
        console.log(decodedTokenInfo);

        req.userInfo = decodedTokenInfo

        next()
        
    } catch (error) {
         return res.status(401).json({
            success:false,
            message:"Access denied. Invalid or expired token. Please login again"
        })
    }
}

module.exports = authMiddleware