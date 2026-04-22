import User from "../models/userModel.js";
import generateToken from "../utils/generateToken.js";
import transporter from "../config/mailAuth.js";
import crypto from "crypto";

export const allUser = (req, res) => {
    res.status(200).json({message: "List of all users"});
}


export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({message: "All fields are required"});
        }
        const findUser = await User.findOne({email});
        if (findUser) {
            return res.status(400).json({message: "User already exists"});
        }

        const responce = await User.create({
            name,
            email,
            password
        })
        const mailOptions = {
            from: process.env.EMAIL_ID,
            to: email,
            subject: "Welcome to our platform",
            // text: `Hello ${name},\n\nThank you for registering on our platform. We're excited to have you on board!\n\nBest regards,\nThe Team`,
            html:`<p>Hello ${name},</p>
            <p>Thank you for registering on our platform. We're excited to have you on board!</p>
            <p>If you ever forget your password, you can reset it <a href="${process.env.FRONTEND_URL}/forgot-password">here</a>.</p>
            <p>Best regards,<br>The Team</p>`
        };
        await transporter.sendMail(mailOptions);
        console.log("Welcome email sent successfully");

        res.status(201).json({message: "User registered successfully", user: responce});
        
    } catch (error) {
        res.status(500).json({message: "Internal server error", error: error.message});
    }
}

export const loginUser = async (req, res) => {    
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(401).json({message: "Email and password are required"});
        }

        const findUser = await User.findOne({email});
        if (!findUser) {
            return res.status(401).json({message: "Invalid email or password"});
        }
        const isMatch = await findUser.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({message: "Invalid email or password"});
        }
        const token = generateToken(findUser._id);
        res.status(200).json({message: "User logged in successfully", token});

    } catch (error) {
        res.status(500).json({message: "Internal server error", error: error.message});
    }
}

export const updateProfile = async (req, res) => {
    try {
        let { name, email } = req.body;
        if(!name){
            name = req.user.name;
        }
        if(!email){
            email = req.user.email;
        }
        req.user.name = name;
        req.user.email = email;
        const updatedUser = await req.user.save();
        res.status(200).json({message: "User profile updated successfully"});
        
    } catch (error) {
        res.status(500).json({message: "Internal server error", error: error.message});
    }
}

export const deleteProfile = (req, res) => {
    res.status(200).json({message: "User account deleted successfully"});
}

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({message: "Email is required"});
        }

        const findUser = await User.findOne({email});
        if (!findUser) {
            return res.status(400).json({message: "User with this email does not exist"});
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString("hex");
        const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");
        
        // Set token and expiry time (10 minutes)
        findUser.resetToken = hashedToken;
        findUser.resetTokenExpire = new Date(Date.now() + 10 * 60 * 1000);
        await findUser.save();

        // Send reset password email
        const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
        const mailOptions = {
            from: process.env.EMAIL_ID,
            to: email,
            subject: "Password Reset Request",
            html:`<p>Hello ${findUser.name},</p>
            <p>You have requested to reset your password. Click the link below to reset your password:</p>
            <p><a href="${resetLink}">Reset Password</a></p>
            <p>This link will expire in 10 minutes.</p>
            <p>If you did not request this, please ignore this email.</p>
            <p>Best regards,<br>The Team</p>`
        };

        await transporter.sendMail(mailOptions);
        console.log("Password reset email sent successfully");

        res.status(200).json({message: "Password reset link has been sent to your email"});

    } catch (error) {
        res.status(500).json({message: "Internal server error", error: error.message});
    }
}

export const resetPassword = async (req, res) => {
    try {
        const { token, newPassword, confirmPassword } = req.body;
        
        if (!token || !newPassword || !confirmPassword) {
            return res.status(400).json({message: "Token and new password are required"});
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({message: "Passwords do not match"});
        }

        // Hash the token to compare with stored token
        const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

        // Find user with matching token
        const findUser = await User.findOne({
            resetToken: hashedToken,
            resetTokenExpire: { $gt: new Date() }
        });

        if (!findUser) {
            return res.status(400).json({message: "Invalid or expired reset token"});
        }

        // Update password
        findUser.password = newPassword;
        findUser.resetToken = null;
        findUser.resetTokenExpire = null;
        await findUser.save();

        // Send confirmation email
        const mailOptions = {
            from: process.env.EMAIL_ID,
            to: findUser.email,
            subject: "Password Reset Successful",
            html:`<p>Hello ${findUser.name},</p>
            <p>Your password has been reset successfully.</p>
            <p>You can now login with your new password.</p>
            <p>If you did not perform this action, please contact us immediately.</p>
            <p>Best regards,<br>The Team</p>`
        };

        await transporter.sendMail(mailOptions);
        console.log("Password reset confirmation email sent successfully");

        res.status(200).json({message: "Password has been reset successfully"});

    } catch (error) {
        res.status(500).json({message: "Internal server error", error: error.message});
    }
}