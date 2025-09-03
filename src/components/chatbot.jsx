import { MessageCircle } from "lucide-react";
import { useState } from "react";

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "👋 Hello! How can I assist you?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    // Fake bot response (replace with actual chatbot API later)
    const botReply = "Thanks for your message. I’ll get back to you soon!";
    setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);

    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chatbot window */}
      {isOpen && (
        <div className="w-80 h-96 bg-gray-900 border border-gray-700 rounded-2xl shadow-xl flex flex-col overflow-hidden mb-3">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 text-white font-bold">
            Tourist Chatbot
          </div>

          {/* Chat messages */}
          <div className="flex-1 p-3 overflow-y-auto text-sm text-gray-200 space-y-2">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-2 rounded-lg max-w-[70%] ${
                  msg.sender === "user"
                    ? "bg-blue-600 ml-auto text-white"
                    : "bg-gray-700 text-gray-100"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input box */}
          <div className="p-2 border-t border-gray-700 flex">
            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-gray-800 p-2 rounded-lg text-white outline-none"
            />
            <button
              onClick={handleSend}
              className="ml-2 bg-blue-600 hover:bg-blue-700 p-2 rounded-lg"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 hover:bg-blue-700 p-4 rounded-full shadow-lg"
      >
        <MessageCircle className="text-white" size={24} />
      </button>
    </div>
  );
}
