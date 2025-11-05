"use client";
import { useChatStore } from "@/components/ChatWidget/store/chatStore";
import { useEffect, useRef, useState } from "react";
import { MessageProp, messages } from "./store/constant";
import Message from "./Message";
import { BiSend } from "react-icons/bi";
import axios from "axios";

const ChatForm = () => {
  const setIsConnected = useChatStore((state) => state.setIsConnected);
  const wsRef = useRef<WebSocket | null>(null);
  const messageEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [input, setInput] = useState("");
  // const [messages, setMessages] = useState<MessageProp[]>([])

  // ✅ Auto-expand textarea height dynamically (up to 3 rows)
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto"; // reset first
    const lineHeight = 24; // adjust to match your font size
    const maxHeight = lineHeight * 3; // 3 rows max
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
  }, [input]);

  // ✅ Auto-scroll to latest message
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ WebSocket handling
  useEffect(() => {
    const ws = new WebSocket(``);
    wsRef.current = ws;

    ws.onopen = () => setIsConnected(true);
    ws.onclose = () => setIsConnected(false);

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      // setMessages((prev) => [...prev, ...data])
    }

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [setIsConnected]);

  const handleSend = () => {
    if (!input.trim()) return;
    console.log("Send:", input);
    setInput("");
  };

  return (
    <div className="flex flex-col h-[90%] w-full bg-white">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {messages && messages.length > 0 ? (
          messages.map((message: MessageProp) => (
            <Message key={message.id} {...message} />
          ))
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm font-sans text-gray-500 text-center">
              No messages yet. Start the conversation!
            </p>
          </div>
        )}
        <div ref={messageEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t bg-gray-50 px-3 py-2">
        <div className="flex items-end gap-2 bg-white rounded-md shadow-sm border px-1.5 py-1.5">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              } else if (e.key === "Enter" && e.shiftKey) {
                e.preventDefault();
                setInput((prev) => prev + "\n");
              }
            }}
            placeholder="Ask Anything . . ."
            className="flex-1 resize-none overflow-y-auto px-1.5 py-2 outline-none text-sm text-gray-700 placeholder-gray-400 placeholder:text-[13px] bg-transparent transition-[height] duration-200 ease-in-out"
          />
          <button
            onClick={handleSend}
            className="bg-black text-white rounded-full p-2 hover:bg-[#808000] hover:cursor-pointer transition-colors"
          >
            <BiSend size={18} />
          </button>
        </div>
        <p className="text-xs text-center text-gray-400 mt-2">Powered by Ava</p>
      </div>
    </div>
  );
};

export default ChatForm;
