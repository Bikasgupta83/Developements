
const express = require("express");
const {
    newChat,
    getAllChat,
    getSpecificChat,
    deleteSpecificChat
} = require("../controllers/chatController");

const router = express.Router();

router.post("/chats", newChat);
router.get("/chats", getAllChat);
router.get("/chats/:chatId", getSpecificChat);
router.delete("/chats/:chatId", deleteSpecificChat);

module.exports = router;
