import express from "express";
import { 
    allUser, 
    deleteProfile, 
    loginUser, 
    registerUser, 
    updateProfile,
    forgotPassword,
    resetPassword
} from "../controller/authcontroller.js";
import { isAdmin, product } from "../middleware/authMiddleware.js";
// import { 
//     allUser, 
//     register
// } from "../controller/authroller.js";

const authRouter = express.Router();

// Get Method

authRouter.get("/all-users", allUser)

// Post Method

authRouter.post("/register", registerUser)


authRouter.post("/login", loginUser)

authRouter.post("/forgot-password", forgotPassword)

authRouter.post("/reset-password", resetPassword)


// Put Method
authRouter.put("/update-profile", product , updateProfile)


// Delete Method
authRouter.delete("/delete-account", deleteProfile)


export default authRouter;