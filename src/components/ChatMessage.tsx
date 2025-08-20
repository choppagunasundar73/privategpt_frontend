import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Bot, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
}

export function ChatMessage({ message, isUser, timestamp }: ChatMessageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState(message);

  const handleSaveEdit = () => {
    setIsEditing(false);
  };

  return (
    <div className={cn("flex gap-4 p-4 relative group", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <Avatar className="h-8 w-8" style={{ backgroundColor: "#937A62" }}>
          <AvatarFallback style={{ backgroundColor: "#937A62", color: "white" }}>
            <Bot className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}
      
      {isUser && (
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity self-center mr-1"
          onClick={() => setIsEditing(true)}
        >
          <Pencil className="h-3 w-3" />
        </Button>
      )}
      
      <div className={cn(
        "max-w-[70%] rounded-2xl px-4 py-3",
        isUser 
          ? "bg-primary text-primary-foreground ml-auto" 
          : "bg-muted text-foreground"
      )}>
        {isEditing ? (
          <div className="flex flex-col gap-2">
            <textarea 
              className="text-sm p-2 border rounded bg-background text-foreground"
              value={editedMessage}
              onChange={(e) => setEditedMessage(e.target.value)}
              rows={3}
            />
            <div className="flex justify-end gap-2">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsEditing(false)}
                className="h-7 px-2 text-xs"
              >
                Cancel
              </Button>
              <Button 
                size="sm" 
                onClick={handleSaveEdit}
                className="h-7 px-2 text-xs"
              >
                Save
              </Button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-sm leading-relaxed">{editedMessage}</p>
            {timestamp && (
              <p className="text-xs mt-2 opacity-70">{timestamp}</p>
            )}
          </>
        )}
      </div>
      
      {isUser && (
        <Avatar className="h-8 w-8 bg-muted">
          <AvatarFallback>
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}