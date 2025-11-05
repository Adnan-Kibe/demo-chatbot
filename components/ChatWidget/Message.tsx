"use client";
import { AnimatePresence, motion } from "motion/react";
import { MessageProp } from "./store/constant";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

const Message = ({ id, sender, content, timestamp }: MessageProp) => {
  const isUser = sender === "user";
  const formattedTime = new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const cleanedContent = content.replace(/【\d+†(?:url|L\d+(?:-L\d+)?)】/g, "");

  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={id}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 18,
          duration: 0.25,
        }}
        className={`flex w-full ${
          isUser ? "justify-end" : "justify-start"
        } mb-1.5`}
      >
        <div
          className={`max-w-[90%] p-1.5 shadow-sm
          ${
            isUser
              ? "bg-[#808000] text-white rounded-br-none"
              : "bg-[#1A1A00] text-gray-100 rounded-bl-none"
          }`}
        >
          <div className="text-[13px] wrap-break-word">
            <div className="overflow-x-auto">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
                components={{
                  h1: ({ node, ...props }) => (
                    <h1
                      className="text-lg font-bold text-blue-300 mt-3 mb-2 border-b border-gray-600 pb-1"
                      {...props}
                    />
                  ),
                  h2: ({ node, ...props }) => (
                    <h2
                      className="text-base font-semibold text-blue-400 mt-3 mb-2"
                      {...props}
                    />
                  ),
                  h3: ({ node, ...props }) => (
                    <h3
                      className="text-sm font-semibold text-blue-300 mt-2 mb-2"
                      {...props}
                    />
                  ),
                  a: ({ node, ...props }) => (
                    <a
                      className="text-blue-400 underline hover:text-blue-300 transition-colors duration-150"
                      target="_blank"
                      rel="noopener noreferrer"
                      {...props}
                    />
                  ),
                  table: ({ node, ...props }) => (
                    <table
                      className="border-collapse border border-gray-600 w-full my-4 text-xs"
                      {...props}
                    />
                  ),
                  th: ({ node, ...props }) => (
                    <th
                      className="border border-gray-600 px-3 py-2 bg-gray-800 text-gray-100 font-medium text-left"
                      {...props}
                    />
                  ),
                  td: ({ node, ...props }) => (
                    <td
                      className="border border-gray-600 px-3 py-2 text-gray-200 align-top"
                      {...props}
                    />
                  ),
                  p: ({ node, ...props }) => (
                    <p className="mb-1.5 leading-relaxed text-gray-100" {...props} />
                  ),
                  ul: ({ node, ...props }) => (
                    <ul
                      className="list-disc ml-5 mb-1.5 space-y-1 text-gray-100"
                      {...props}
                    />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol
                      className="list-decimal ml-5 mb-1.5 space-y-1 text-gray-100"
                      {...props}
                    />
                  ),
                }}
              >
                {cleanedContent}
              </ReactMarkdown>
            </div>
          </div>
          <p className="text-[12px] text-gray-300  text-right">{formattedTime}</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Message;
