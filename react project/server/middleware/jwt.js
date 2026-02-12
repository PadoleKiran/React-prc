import jwt from "jsonwebtoken";
import createError from "../utils/createError.js";

export const verifyToken = (req, res, next) => {
    const token = req.cookies.accessToken;

    console.log(token);

    // if(!token) return res.status(401).send("You are not authenticated!");
    if(!token) return next(createError(401, "you are not authenticated!"));

    jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
            // res.send(playload)
    
            if(err){
                return next(createError(403, "Token is not valid"));
            }
            req.userId = payload.id;
            req.isSeller = payload.isSeller;

            next();
    
    
        })
}