
const isAdminMiddleware = (req,res,next)=>{
    if(req.userInfo.role !== "admin"){
        return res.status(403).json({
            success:false,
            message:"Admin Access Denid"
        })
    }
    next()
}

module.exports = isAdminMiddleware