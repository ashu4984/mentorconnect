import Chat from "../models/Chat.js";
import Message from "../models/Message.js";
import User from "../models/User.js";

/**
 * @desc    Get or create a chat between two users
 * @route   POST /api/messages/chat
 * @access  Private
 */
export const accessChat = async (req, res) => {
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ success: false, message: "UserId param not sent with request" });
  }

  var isChat = await Chat.find({
    participants: { $all: [req.user._id, userId] },
  })
    .populate("participants", "-password")
    .populate("lastMessage");

  isChat = await User.populate(isChat, {
    path: "lastMessage.sender",
    select: "profile.fullName profile.photo email",
  });

  if (isChat.length > 0) {
    res.send(isChat[0]);
  } else {
    var chatData = {
      participants: [req.user._id, userId],
    };

    try {
      const createdChat = await Chat.create(chatData);
      const FullChat = await Chat.findOne({ _id: createdChat._id }).populate(
        "participants",
        "-password"
      );
      res.status(200).json(FullChat);
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
};

/**
 * @desc    Fetch all chats for a user
 * @route   GET /api/messages/chats
 * @access  Private
 */
export const fetchChats = async (req, res) => {
  try {
    Chat.find({ participants: { $elemMatch: { $eq: req.user._id } } })
      .populate("participants", "-password")
      .populate("lastMessage")
      .sort({ updatedAt: -1 })
      .then(async (results) => {
        results = await User.populate(results, {
          path: "lastMessage.sender",
          select: "profile.fullName profile.photo email",
        });
        res.status(200).send(results);
      });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Send a message
 * @route   POST /api/messages
 * @access  Private
 */
export const sendMessage = async (req, res) => {
  const { content, chatId } = req.body;

  if (!content || !chatId) {
    return res.status(400).json({ success: false, message: "Invalid data passed into request" });
  }

  var newMessage = {
    sender: req.user._id,
    content: content,
    chat: chatId,
  };

  try {
    var message = await Message.create(newMessage);

    message = await message.populate("sender", "profile.fullName profile.photo");
    message = await message.populate("chat");
    message = await User.populate(message, {
      path: "chat.participants",
      select: "profile.fullName profile.photo email",
    });

    await Chat.findByIdAndUpdate(req.body.chatId, {
      lastMessage: message,
      latestMessageText: content,
    });

    res.json(message);
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Fetch all messages for a specific chat
 * @route   GET /api/messages/:chatId
 * @access  Private
 */
export const allMessages = async (req, res) => {
  try {
    const messages = await Message.find({ chat: req.params.chatId })
      .populate("sender", "profile.fullName profile.photo email")
      .populate("chat");
    res.json(messages);
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
