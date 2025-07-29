import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, FileText, Calculator, Receipt, Building, User, Bot } from "lucide-react";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

const QUICK_PROMPTS = [
  {
    icon: FileText,
    title: "Tax Document Analysis",
    prompt: "Analyze this tax document and extract key information including deductions, income sources, and potential tax savings.",
  },
  {
    icon: Calculator,
    title: "Audit Report Summary",
    prompt: "Summarize this audit report highlighting critical findings, recommendations, and compliance issues.",
  },
  {
    icon: Receipt,
    title: "Invoice Processing",
    prompt: "Extract all invoice details including vendor information, amounts, line items, and payment terms.",
  },
  {
    icon: Building,
    title: "Bank Statement Review",
    prompt: "Analyze this bank statement for transaction patterns, cash flow analysis, and unusual activities.",
  },
];

const MOCK_RESPONSES = [
  "I've analyzed your document and found the following key insights...",
  "Based on the document provided, here's a comprehensive summary...",
  "After processing your file, I've extracted the following information...",
  "I've completed the analysis of your document. Here are the main findings...",
];

export const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm Slikk AI, your document analysis assistant. Upload a document or ask me about tax documents, audit reports, invoices, or bank statements. How can I help you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = (message: string) => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: `${MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]}

**Key Extracted Information:**
• Document Type: ${message.includes('tax') ? 'Tax Document' : message.includes('audit') ? 'Audit Report' : message.includes('invoice') ? 'Invoice' : 'Bank Statement'}
• Processing Date: ${new Date().toLocaleDateString()}
• Confidence Score: 98.5%

**Summary:**
This document has been successfully processed using advanced AI analysis. The extracted data shows compliance with standard formatting and contains all required fields for further processing.

**Next Steps:**
1. Review the extracted data for accuracy
2. Export results to your preferred format
3. Set up automated processing for similar documents

Would you like me to perform any specific analysis or extract additional information from this document?`,
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1500);
  };

  const handleQuickPrompt = (prompt: string) => {
    handleSendMessage(prompt);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            <div className={`flex items-start space-x-3 max-w-[80%]`}>
              {!message.isUser && (
                <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
              
              <Card className={`p-4 ${
                message.isUser 
                  ? 'chat-message-user shadow-soft' 
                  : 'chat-message-ai shadow-soft'
              }`}>
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </div>
                <div className="text-xs opacity-70 mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </Card>
              
              {message.isUser && (
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Prompts */}
      <div className="p-4 border-t bg-muted/30">
        <p className="text-sm font-medium text-muted-foreground mb-3">Quick Actions:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {QUICK_PROMPTS.map((prompt, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="justify-start text-left h-auto p-3 hover:shadow-soft transition-all"
              onClick={() => handleQuickPrompt(prompt.prompt)}
            >
              <prompt.icon className="w-4 h-4 mr-2 flex-shrink-0" />
              <div className="truncate">
                <div className="font-medium text-xs">{prompt.title}</div>
              </div>
            </Button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 border-t bg-card">
        <div className="flex space-x-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about document analysis, tax processing, audit reviews..."
            className="flex-1"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSendMessage(inputValue);
              }
            }}
          />
          <Button
            onClick={() => handleSendMessage(inputValue)}
            className="gradient-primary border-0"
            disabled={!inputValue.trim()}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};