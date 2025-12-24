import express from "express";
import { verifyToken } from "../middlewares/authMiddleware.js";
import authorizeRoles from "../middlewares/roleMiddleware.js";
const router = express.Router()

//only admin can access this route
router.get("/admin", verifyToken, authorizeRoles("admin"),(req, res)=>{
    res.json({message: "hello admin"})
})
// both admin and manager can access this route
router.get("/manager",verifyToken ,authorizeRoles("admin","manager"),(req, res)=>{
    res.json({message: "hello manager"})
})
// all can access this route. 
router.get("/user",verifyToken,authorizeRoles("user", "admin", "manager"),(req, res)=>{
    res.json({message: "hello user"})
})

export default router;