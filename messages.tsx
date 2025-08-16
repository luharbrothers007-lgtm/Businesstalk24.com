import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockConversations } from "@/data/mock-data";

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0]);
  const [messageInput, setMessageInput] = useState("");

  const sendMessage = () => {
    if (!messageInput.trim()) return;
    
    // In a real app, this would send the message to the backend
    console.log("Sending message:", messageInput);
    setMessageInput("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Messages</h1>
      
      <Card className="bg-white border-2 border-black h-96 flex">
        {/* User List */}
        <div className="w-1/3 border-r border-black">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold">Conversations</h3>
          </div>
          <div className="overflow-y-auto h-full">
            {mockConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${
                  selectedConversation.id === conversation.id ? "bg-gray-100" : ""
                }`}
                data-testid={`conversation-${conversation.user.id}`}
              >
                <div className="flex items-center">
                  <Avatar className="mr-3">
                    <AvatarFallback className="bg-gray-300 text-gray-600">
                      {conversation.user.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-semibold">{conversation.user.name}</div>
                    <div className="text-sm text-gray-600 truncate">
                      {conversation.preview}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="font-semibold" data-testid="chat-title">
              {selectedConversation.user.name}
            </h3>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto">
            {selectedConversation.messages.map((message) => (
              <div
                key={message.id}
                className={`mb-4 ${message.isMe ? "text-right" : ""}`}
                data-testid={`message-${message.id}`}
              >
                <div
                  className={`inline-block p-3 rounded-lg max-w-xs ${
                    message.isMe
                      ? "bg-warm-orange text-white ml-auto"
                      : "bg-gray-100"
                  }`}
                >
                  <p>{message.content}</p>
                  <div
                    className={`text-xs mt-1 ${
                      message.isMe ? "text-orange-100" : "text-gray-500"
                    }`}
                  >
                    {message.timestamp}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <Input
                type="text"
                placeholder="Type your message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                data-testid="input-message"
              />
              <Button
                onClick={sendMessage}
                className="bg-warm-orange hover:bg-warm-orange-hover text-white"
                data-testid="button-send"
              >
                Send
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
