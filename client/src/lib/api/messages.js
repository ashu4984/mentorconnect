import axios from "./axios";

export const fetchChats = async () => {
  const response = await axios.get("/messages/chats");
  return response.data;
};

export const accessChat = async (userId) => {
  const response = await axios.post("/messages/chat", { userId });
  return response.data;
};

export const fetchMessages = async (chatId) => {
  const response = await axios.get(`/messages/${chatId}`);
  return response.data;
};

export const sendMessage = async (content, chatId) => {
  const response = await axios.post("/messages", { content, chatId });
  return response.data;
};
