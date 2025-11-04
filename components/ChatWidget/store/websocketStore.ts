import { create } from "zustand";

type WebStoreProp = {
    id: string
    setData: (id: string) => void
}

export const useWebStore = create<WebStoreProp>((set) => ({
    id: "",
    setData: (id) => set({ id })
}))