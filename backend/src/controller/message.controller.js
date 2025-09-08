import cloudinary from "../lib/cloudinary.js";
import Message from "../models/message.model.js";
import User from "../models/user.model.js";

export const getUserForSideBar = async (req , res) => {
    try {
        const loginUserId = req.user._id;
        const filterUsers = await User.find({_id :{ $ne: loginUserId }}).select('-password')

        res.status(200).json({ filterUsers })

    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Internal Server Error" })
    }
}

export const getMessages = async (req , res) => {
    try {
        const {id : userToChatId} = req.params
        const senderId = req.user._id;

        const messages = await Message.find({
            $or: [
                { sender: senderId, receiver: userToChatId },
                { sender: userToChatId, receiver: senderId }
            ]
        }).sort({ createdAt: 1 });

        return res.status(200).json({ messages } )

    }
    catch(err) {
        console.log(err)
        return res.status(500).json({ message: "Internal Server Error" })
    }
}

export const sendMessage = async (req , res) => {
    try {
        const {text , image} = req.body;
        const {id : receiverId} = req.params

        let imageUrl;

        if (image) {
            const uploadedResponse = cloudinary.uploader.upload(image)
            imageUrl = (await uploadedResponse).secure_url
        }

        const newMessage =  new Message ({
            senderId : req.user._id,
            recieverId : receiverId,
            text : text,
            image : imageUrl
        })

        await newMessage.save()

        res.status(201).json(newMessage)

    }catch (err){
        console.log(err)
        return res.status(500).json({ message: "Internal Server Error in sendMessage Controller" })
    }
}