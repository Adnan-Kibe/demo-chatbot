export type ChatWidgetProp = {
  position: "bottom-left" | "bottom-right";
  color: string;
  name: string
};

export type MessageProp = {
  id: string;
  content: string;
  timestamp: string;
  sender: "user" | "bot";
};

export const messages: MessageProp[] = [
  {
    id: "1",
    content: "Hi there! 👋 I'm Ava, your travel assistant. How can I help you today?",
    timestamp: new Date().toISOString(),
    sender: "bot",
  },
  {
    id: "2",
    content: "Hey Ava! I’m looking for flight options to Paris next month.",
    timestamp: new Date(Date.now() + 1000 * 5).toISOString(),
    sender: "user",
  },
  {
    id: "3",
    content: "Got it ✈️ When exactly would you like to travel?",
    timestamp: new Date(Date.now() + 1000 * 10).toISOString(),
    sender: "bot",
  },
  {
    id: "4",
    content: "Around December 10th, returning on the 20th.",
    timestamp: new Date(Date.now() + 1000 * 15).toISOString(),
    sender: "user",
  },
  {
    id: "5",
    content: "Perfect! I found several flights from Nairobi to Paris. Would you like me to show the cheapest or the fastest one?",
    timestamp: new Date(Date.now() + 1000 * 20).toISOString(),
    sender: "bot",
  },
  {
    id: "6",
    content: "Show me the cheapest one, please.",
    timestamp: new Date(Date.now() + 1000 * 25).toISOString(),
    sender: "user",
  },
  {
    id: "7",
    content: "Here’s the best deal I found: Kenya Airways, departing Dec 10 at 22:30 — KES 75,000 round trip. ✅",
    timestamp: new Date(Date.now() + 1000 * 30).toISOString(),
    sender: "bot",
  },
  {
    id: "8",
    content: "That sounds great! Can I book it directly here?",
    timestamp: new Date(Date.now() + 1000 * 35).toISOString(),
    sender: "user",
  },
  {
    id: "9",
    content: "Absolutely! Click the **Book Now** button below or type *book flight* to start your reservation process.",
    timestamp: new Date(Date.now() + 1000 * 40).toISOString(),
    sender: "bot",
  },
];
