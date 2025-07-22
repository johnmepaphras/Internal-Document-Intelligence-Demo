import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ChatInterface } from "@/components/ChatInterface";
import { FileUpload } from "@/components/FileUpload";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, MessageSquare } from "lucide-react";

const Index = () => {
  const [showChat, setShowChat] = useState(false);
  const [showUpload, setShowUpload] = useState(false);

  const handleToggleChat = () => {
    setShowChat(!showChat);
    if (showUpload) setShowUpload(false);
  };

  const handleStartChat = () => {
    setShowChat(true);
    setShowUpload(false);
  };

  const handleFileUpload = (file: File) => {
    console.log("File uploaded:", file.name);
    // In a real app, this would process the file
  };

  if (showChat) {
    return (
      <div className="h-screen flex flex-col">
        <Header onToggleChat={handleToggleChat} />
        <div className="flex-1 relative">
          <ChatInterface />
          <Button
            onClick={handleToggleChat}
            variant="outline"
            size="sm"
            className="absolute top-4 right-4 z-10"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header onToggleChat={handleToggleChat} showChatToggle={true} />
      
      <main>
        <HeroSection onStartChat={handleStartChat} />
        
        {/* Features Demo Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                See KKC AI in Action
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Experience the power of AI-driven document processing with our interactive demo
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 items-stretch max-w-7xl mx-auto">
              {/* File Upload Demo */}
              <div className="flex flex-col">
                <Card className="p-6 h-full flex flex-col">
                  <h3 className="text-xl font-semibold mb-6 text-center">Document Upload & Processing</h3>
                  <div className="flex-1">
                    <FileUpload onFileUpload={handleFileUpload} />
                  </div>
                </Card>
              </div>
              
              {/* Chat Preview */}
              <div className="flex flex-col">
                <Card className="p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold">AI Chat Assistant</h3>
                    <Button
                      onClick={handleStartChat}
                      variant="outline"
                      size="sm"
                      className="flex items-center space-x-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Try Chat</span>
                    </Button>
                  </div>
                  
                  <div className="flex-1 space-y-4 bg-muted/50 rounded-lg p-4 min-h-[400px] overflow-y-auto">
                    <div className="flex justify-start">
                      <div className="bg-chat-ai text-chat-ai-foreground rounded-lg p-3 max-w-[85%] shadow-soft">
                        <p className="text-sm leading-relaxed">
                          Hello! I can help you analyze tax documents, extract invoice data, 
                          summarize audit reports, and review bank statements. What would you like to process today?
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <div className="bg-chat-user text-chat-user-foreground rounded-lg p-3 max-w-[85%] shadow-soft">
                        <p className="text-sm leading-relaxed">
                          Can you analyze this tax document and find all deductions?
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex justify-start">
                      <div className="bg-chat-ai text-chat-ai-foreground rounded-lg p-3 max-w-[85%] shadow-soft">
                        <p className="text-sm leading-relaxed">
                          I've analyzed your tax document and found 12 deductions totaling $8,450. 
                          Here's a breakdown: Business expenses ($3,200), Home office ($1,800), 
                          Professional development ($1,450)...
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-20 gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-6">
              Ready to Transform Your Document Workflow?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses already using KKC AI to streamline their document processing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                onClick={handleStartChat}
                className="px-8 py-3 text-lg"
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-3 text-lg border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Book Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
