import { Button } from "@/components/ui/button";
import { FileText, Menu } from "lucide-react";

interface HeaderProps {
  onToggleChat: () => void;
  showChatToggle?: boolean;
}

export const Header = ({ onToggleChat, showChatToggle = true }: HeaderProps) => {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center gap-2">
            <img 
              src="/slikklogo.svg" 
              alt="Slikk Logo"
              className="h-8"
            />
          </div>
          {/* <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary-foreground" />
          </div> */}
          <div>
            <h1 className="text-xl font-bold text-foreground">SLIKK AI</h1>
            <p className="text-xs text-muted-foreground">Internal Document Intelligence Platform</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {showChatToggle && (
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleChat}
              className="hidden md:flex items-center space-x-2"
            >
              <Menu className="w-4 h-4" />
              <span>Chat Assistant</span>
            </Button>
          )}
          
          <Button
              variant="default"
              size="sm"
              className="gradient-primary border-0"
              onClick={() => window.open('https://slikk.ai/contact-us', '_blank')}
            >
              Get Started
            </Button>
        </div>
      </div>
    </header>
  );
};