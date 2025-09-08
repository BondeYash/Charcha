import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import { generateToken } from "../lib/utils.js";
import cloudinary from "../lib/cloudinary.js";


export const signup = async (req, res) => {
  const { email, fullname, password } = req.body;

  // Validate inputs
  if (!email || !fullname || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      email,
      fullname,
      password: hashedPassword,
    });

    await newUser.save(); // Save user to DB

    // Generate token & set cookie
    generateToken(newUser._id, res);

    // Send response
    return res.status(201).json({
      id: newUser._id,
      email: newUser.email,
      fullname: newUser.fullname,
    });
  } catch (err) {
    console.error("Signup Error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


export const login = async (req, res) => {
  const { email, password } = req.body;

  // Validate inputs
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate token & set cookie
    generateToken(user._id, res);

    // Send response
    return res.status(200).json({
      _id: user._id,
      email: user.email,
      fullname: user.fullname,
      profilePic: user.profilePic || null,
    });
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


export const logout = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
    });

    return res.status(200).json({ message: "Logout successful" });
  } catch (err) {
    console.error("Logout Error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


export const updateProfile = async (req , res) => {
    
    try {
        const {profilePic} = req.body
        const userId = req.user._id
        
        if (!profilePic) {
            return res.status(400).json({ message: "Profile picture URL is required" });
        }

        const updateResponse = await cloudinary.uploader.upload(profilePic)
        const updatedUser = await User.findByIdAndUpdate(userId , {profilePic : updateResponse.secure_url} , {new : true})

        return res.status(200).json({ message: "Profile picture updated successfully", user: updatedUser });

    }
    catch (err) {
        console.error("Update Profile Error:", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const checkUser = (req , res) => {
    try {
        return res.status(200).json({user : req.user})
    }catch(err) {
        console.error("Check User Error:", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}