import { create } from "zustand";

type ChatStoreProp = {
    isConnected: boolean
    setIsConnected: (isConnected: boolean) => void
}

export const useChatStore = create<ChatStoreProp>((set) => ({
    isConnected: false,
    setIsConnected: (isConnected) => set({ isConnected })
}))