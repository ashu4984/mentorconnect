import express from "express";
import { protect } from "../middlewares/auth.js";
import {
  accessChat,
  fetchChats,
  sendMessage,
  allMessages,
} from "../controllers/messageController.js";

const router = express.Router();

router.route("/").post(protect, sendMessage);
router.route("/chats").get(protect, fetchChats);
router.route("/chat").post(protect, accessChat);
router.route("/:chatId").get(protect, allMessages);

export default router;
