"use client";
import { MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import ChatForm from "./ChatForm";
import { useChatStore } from "@/components/ChatWidget/store/chatStore";
import { ChatWidgetProp } from "@/components/ChatWidget/store/constant";

const ChatWidget = ({ position = "bottom-right", color, name }: ChatWidgetProp) => {
  const [isOpen, setIsOpen] = useState(false);
  const isConnected = useChatStore((state) => state.isConnected);
  const handleOpen = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div
      className={`fixed z-50 ${
        position === "bottom-right" ? "bottom-4 right-4" : "bottom-4 left-4"
      }`}
    >
      <AnimatePresence mode="wait">
        {!isOpen && (
          <motion.div
            key={"chat-bubble"}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={handleOpen}
            className={`border p-2 rounded-full text-white `}
            style={{ backgroundColor: color }}
          >
            <MessageCircle size={30} />
          </motion.div>
        )}
        {isOpen && (
          <motion.div
            key="chat-box"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 18,
              duration: 0.3,
            }}
            className="w-[400px] h-[625px] shadow-2xl flex flex-col overflow-hidden"
            style={{ backgroundColor: color }}
          >
            <div className="flex flex-col p-1 m-1">
              <div className="flex justify-between ml-2">
                <h2 className="text-md capitalize font-semibold">{name}</h2>
                <motion.div
                  whileHover={{ scale: 1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleOpen}
                  className="flex items-center px-2 py-1 hover:rounded-sm hover:cursor-pointer hover:text-white   "
                >
                  <X size={14} />
                </motion.div>
              </div>
              <div className="flex items-center gap-1 text-sm ml-2">
                {/* Status Indicator */}
                <span
                  className={`inline-block w-1.5 h-1.5 rounded-full ${
                    isConnected ? "bg-green-400" : "bg-red-500"
                  }`}
                ></span>

                {/* Status Text */}
                <span className="text-[#FFEEE6] text-[12px]">{isConnected ? "Connected" : "Disconnected"}</span>
              </div>
            </div>

            <ChatForm />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatWidget;
