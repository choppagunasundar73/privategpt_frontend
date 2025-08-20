import { useState, KeyboardEvent, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, ThumbsUp, ThumbsDown, TrendingUp, Search } from "lucide-react";
import MiftahLogo from "@/assets/miftah_logo.png";
import { ChatMessage } from "./ChatMessage";
import { RecommendationCard } from "./RecommendationCard";

interface ChatInterfaceProps {
  className?: string;
}

// Mock data for initial messages
const mockMessages = [
  {
    id: "1",
    role: "user",
    content: "Show me the best luxury hotels in Dubai",
    timestamp: new Date().toISOString(),
  },
  {
    id: "2",
    role: "assistant",
    content:
      "I've found some exceptional luxury hotels in Dubai for you. Here are my top recommendations based on your preferences:",
    timestamp: new Date().toISOString(),
  },
];

// Mock data for recommendations
const mockRecommendations = [
  {
    title: "Burj Al Arab Jumeirah",
    description: "Iconic sail-shaped luxury hotel with stunning Arabian Gulf views",
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=2487&auto=format&fit=crop",
    rating: 5,
    price: "$1,200/night",
    location: "Jumeirah Beach Road",
    date: "Available from May 15",
  },
  {
    title: "Atlantis The Royal",
    description: "Ultra-luxury resort featuring celebrity chef restaurants and infinity pools",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2340&auto=format&fit=crop",
    rating: 5,
    price: "$950/night",
    location: "Palm Jumeirah",
    date: "Available from May 10",
  },
];

export function ChatInterface({ className }: ChatInterfaceProps) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<typeof mockMessages>([]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [selectedQuery, setSelectedQuery] = useState("");
  const [showRecommendations, setShowRecommendations] = useState(false);

  // Suggested queries
  const suggestedQueries = [
    "Dubai's top rooftop lounges tonight",
    "Chef's special tasting menus nearby",
    "Private yacht rentals for the weekend",
    "Best luxury spas with last-minute slots",
    "Exclusive events in Dubai this week",
    "Hidden fine-dining gems to discover",
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Add user message
      const userMessage = {
        id: Date.now().toString(),
        role: "user",
        content: message,
        timestamp: new Date().toISOString(),
      };

      // Add bot response
      const botResponse = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `I've found some great options for "${message}". Here are my recommendations:`,
        timestamp: new Date().toISOString(),
      };

      setMessages([...messages, userMessage, botResponse]);
      setMessage("");
      setShowChat(true);
      setShowSuggestions(false);
      setShowRecommendations(true);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (query: string) => {
    // Add user message with the selected query
    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: query,
      timestamp: new Date().toISOString(),
    };

    // Add bot response
    const botResponse = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: `I've found some great options for "${query}". Here are my recommendations:`,
      timestamp: new Date().toISOString(),
    };

    setMessages([userMessage, botResponse]);
    setSelectedQuery(query);
    setShowChat(true);
    setShowSuggestions(false);
    setShowRecommendations(true);
  };

  return (
    <div className={cn("flex flex-col h-full min-h-screen", className)}>
      {!showChat ? (
        // Initial state with search bar and suggestions
        <div className="flex-1 flex flex-col items-center justify-center w-full px-4">
          <div className="max-w-3xl w-full flex flex-col items-center">
            {/* Logo Section */}
            <div className="flex flex-col items-center justify-center py-8 mb-6">
              <div style={{ width: 150, height: 60 }}>
                <img
                  src={MiftahLogo}
                  alt="Miftah"
                  style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                />
              </div>
            </div>
            
            {/* Search Bar */}
            <div className="mb-8 w-full max-w-2xl">
              <div className="relative rounded-full border border-[#c0a080] bg-background/80 backdrop-blur p-1">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c0a080]">
                  <Search className="h-5 w-5" />
                </div>
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Your Concierge, Always Ready"
                  className="border-0 pl-12 pr-12 py-6 h-14 rounded-full focus:ring-0 focus:outline-none bg-transparent"
                />
                <Button
                  onClick={handleSendMessage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 p-0 rounded-full bg-[#c0a080] hover:bg-[#a88b6e] text-white"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            {/* Suggestions Card */}
            <div className="w-full max-w-2xl">
              <div className="rounded-xl border border-[#c0a080] bg-background/80 backdrop-blur overflow-hidden">
                {suggestedQueries.map((query, index) => (
                  <button
                    key={index}
                    className={cn(
                      "flex items-center text-left w-full px-6 py-4 hover:bg-accent/10 transition-colors",
                      index !== suggestedQueries.length - 1 && "border-b border-[#c0a080]/30"
                    )}
                    onClick={() => handleSuggestionClick(query)}
                  >
                    <TrendingUp className="h-5 w-5 mr-4 text-[#c0a080]" />
                    <span className="text-base text-foreground">{query}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Chat state with messages and recommendations
        <div className="flex flex-col h-full">
          {/* Logo Section - smaller when in chat */}
          <div className="flex flex-col items-center justify-center py-4 mb-4">
            <div style={{ width: 120, height: 48 }}>
              <img
                src={MiftahLogo}
                alt="Miftah"
                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
              />
            </div>
          </div>
          
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto px-4 max-w-4xl mx-auto w-full">
            <div className="space-y-4 mb-6">
              {messages.map((msg) => (
                <ChatMessage 
                  key={msg.id}
                  message={msg.content}
                  isUser={msg.role === "user"}
                  timestamp={new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                />
              ))}
              
              {/* Recommendations Section */}
              {showRecommendations && (
                <div className="w-full">
                  <div className="mb-4">
                    <h3 className="font-semibold text-foreground mb-4">Miftah Recommended hotels in Dubai</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      {mockRecommendations.map((rec, index) => (
                        <RecommendationCard key={index} {...rec} />
                      ))}
                    </div>
                  </div>
                  
                  {/* Feedback buttons */}
                  <div className="flex gap-2 mb-6">
                    <Button variant="ghost" size="sm" className="hover:bg-accent">
                      <ThumbsUp className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="hover:bg-accent">
                      <ThumbsDown className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input Section - At bottom in chat state */}
          <div className="sticky bottom-0 bg-background/95 backdrop-blur pt-2 pb-4 px-4">
            <div className="max-w-4xl mx-auto">
              <div className="relative rounded-full border border-[#c0a080] bg-background/80 backdrop-blur p-1">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c0a080]">
                  <Search className="h-5 w-5" />
                </div>
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Your Concierge, Always Ready"
                  className="border-0 pl-12 pr-12 py-6 h-14 rounded-full focus:ring-0 focus:outline-none bg-transparent"
                />
                <Button
                  onClick={handleSendMessage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 p-0 rounded-full bg-[#c0a080] hover:bg-[#a88b6e] text-white"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
