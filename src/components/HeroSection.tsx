import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, FileText, Zap, Shield, Clock } from "lucide-react";

interface HeroSectionProps {
  onStartChat: () => void;
}

export const HeroSection = ({ onStartChat }: HeroSectionProps) => {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-background to-muted/20">
      {/* Hero Content */}
      <div className="container mx-auto px-4 pt-16 pb-20">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Intelligent Document{" "}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Processing
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Transform your document workflows with AI-powered analysis, extraction, and summarization. 
            Process tax documents, audit reports, invoices, and bank statements with precision.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="gradient-primary border-0 shadow-glow px-8 py-3 text-lg"
              onClick={onStartChat}
            >
              <Zap className="w-5 h-5 mr-2" />
              Start AI Chat
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
              <Upload className="w-5 h-5 mr-2" />
              Upload Document
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 animate-slide-up">
          <Card className="p-6 gradient-card shadow-medium hover:shadow-glow transition-all">
            <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Smart Analysis</h3>
            <p className="text-muted-foreground">
              Advanced AI algorithms extract key information from complex documents with 99.5% accuracy.
            </p>
          </Card>

          <Card className="p-6 gradient-card shadow-medium hover:shadow-glow transition-all">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Lightning Fast</h3>
            <p className="text-muted-foreground">
              Process hundreds of documents in seconds. Save hours of manual work with automated extraction.
            </p>
          </Card>

          <Card className="p-6 gradient-card shadow-medium hover:shadow-glow transition-all">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Secure & Compliant</h3>
            <p className="text-muted-foreground">
              Enterprise-grade security with SOC 2 compliance. Your documents are always protected.
            </p>
          </Card>
        </div>

        {/* Document Types */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">Supported Document Types</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { name: "Tax Documents", icon: "📄" },
              { name: "Audit Reports", icon: "📊" },
              { name: "Invoices", icon: "🧾" },
              { name: "Bank Statements", icon: "🏦" },
              { name: "Legal Contracts", icon: "📝" },
              { name: "Financial Reports", icon: "💰" },
              { name: "Insurance Forms", icon: "🛡️" },
              { name: "Medical Records", icon: "🏥" },
            ].map((type, index) => (
              <Card key={index} className="p-4 text-center hover:shadow-soft transition-all cursor-pointer">
                <div className="text-2xl mb-2">{type.icon}</div>
                <p className="text-sm font-medium">{type.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};