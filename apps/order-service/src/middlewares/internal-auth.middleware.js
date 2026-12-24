import {SERVICE_SECRET} from '../config/env.js'

const internalAuthMiddleware = (req,res,next)=>{
    const secret = req.headers["x-internal-service-secret"]
    const userId = req.headers["x-authenticated-user-id"]

    if(!SERVICE_SECRET || secret!==SERVICE_SECRET){
        return res.status(401).json({
            success : false,
            message : "Unauthorized internal service request"
        })
    }

    if(!userId || !userId.trim()){
        return res.status(401).json({
            success : false,
            message : "Authenticated user indetity missing"
        })
    }

    req.user = {id : userId}
    next();

}

export default internalAuthMiddleware