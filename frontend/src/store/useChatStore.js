import { create } from "zustand";
import toast from "react-hot-toast";
import  axios  from "../lib/axios.js";
import { useAuthStore } from "./useAuthStore.js";

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,

  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axios.get("/messages/user");
      set({ users: res.data.filterUsers });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
  set({ isMessagesLoading: true });
  try {
    const response = await axios.get(`/messages/${userId}`);
    set({ messages: Array.isArray(response.data) ? response.data : [] });
  } catch (err) {
    toast.error("Failed to fetch messages");
    set({ messages: [] });
  } finally {
    set({ isMessagesLoading: false });
  }
},
  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    try {
      const res = await axios.post(`/messages/send/${selectedUser._id}`, messageData);
      set({ messages: [...messages, res.data] });
    } catch (error) {
      toast.error(error.response.data.message);
    }
  },

subscribeToMessages: () => {
  const { selectedUser } = get();
  if (!selectedUser) return;

  const socket = useAuthStore.getState().socket;

  socket.on("newMessage", (newMessage) => {
    // Show messages sent to OR received from the selected user
    const isRelevant =
      newMessage.senderId === selectedUser._id ||
      newMessage.receiverId === selectedUser._id;

    if (!isRelevant) return;

    set({
      messages: [...get().messages, newMessage],
    });
  });
},

unsubscribeFromMessages: () => {
  const socket = useAuthStore.getState().socket;
  if (socket) {
    socket.off("newMessage");
  }
},
  setSelectedUser: (selectedUser) => set({ selectedUser }),
}));