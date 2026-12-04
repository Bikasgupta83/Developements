
const mongoose = require("mongoose");
const Chat  = require("../models/chatSchema");

const newChat = async (req, res) => {
    try {
        const { from, to, message } = req.body;

        if (!from || !to || !message) {
            return res.status(400).json({
                success: false,
                message: "From, to and message are required"
            });
        }

        if (
            !mongoose.Types.ObjectId.isValid(from) ||
            !mongoose.Types.ObjectId.isValid(to)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        if (from === to) {
            return res.status(400).json({
                success: false,
                message: "Cannot create chat with yourself"
            });
        }

        const existingChat = await Chat.findOne({
            $or: [
                { from, to },
                { from: to, to: from }
            ]
        });

        if (existingChat) {
            existingChat.messages.push({
                sender: from,
                message
            });
            await existingChat.save();

            return res.status(200).json({
                success: true,
                message: "Message added successfully",
                data: existingChat
            });
        }

        const newChatRes = await Chat.create({
            from,
            to,
            message,
            messages: [{
                sender: from,
                message
            }]
        });

        return res.status(201).json({
            success: true,
            message: "New chat created successfully",
            data: newChatRes
        });

    } catch (error) {
        console.error("New Chat Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create new chat"
        });
    }
};


const getAllChat = async (req, res) => {
    try {
        const { userId } = req.query;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const allChat = await Chat.find({
            $or: [
                { from: userId },
                { to: userId }
            ]
        }).sort({ created_at: -1 });

        return res.status(200).json({
            success: true,
            message: allChat.length
                ? "Chats fetched successfully"
                : "No chats found",
            count: allChat.length,
            data: allChat
        });

    } catch (error) {
        console.error("Get All Chats Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch chats"
        });
    }
};


const getSpecificChat = async (req, res) => {
    try {
        const { chatId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(chatId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid chat ID"
            });
        }

        const found = await Chat.findById(chatId);

        if (!found) {
            return res.status(404).json({
                success: false,
                message: "Chat not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Chat fetched successfully",
            data: found
        });

    } catch (error) {
        console.error("Get Specific Chat Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch chat"
        });
    }
};


const deleteSpecificChat = async (req, res) => {
    try {
        const { chatId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(chatId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid chat ID"
            });
        }

        const deleteRes = await Chat.findByIdAndDelete(chatId);

        if (!deleteRes) {
            return res.status(404).json({
                success: false,
                message: "Chat not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Chat deleted successfully",
            data: deleteRes
        });

    } catch (error) {
        console.error("Delete Chat Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete chat"
        });
    }
};



module.exports = {
    newChat,
    getAllChat,
    getSpecificChat,
    deleteSpecificChat
};
