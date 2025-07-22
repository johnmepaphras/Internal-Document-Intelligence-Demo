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
            Internal document intelligence platform for KKC & Co's audit, finance, and taxation operations. 
            Streamline client document processing with AI-powered analysis and extraction.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="gradient-primary border-0 shadow-glow px-8 py-3 text-lg"
              onClick={onStartChat}
            >
              <Zap className="w-5 h-5 mr-2" />
              Start Document Analysis
            </Button>
            <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
              <Upload className="w-5 h-5 mr-2" />
              Upload Client Documents
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 animate-slide-up">
          <Card className="p-6 gradient-card shadow-medium hover:shadow-glow transition-all">
            <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Client Document Analysis</h3>
            <p className="text-muted-foreground">
              Process client tax returns, audit documents, and financial statements with 99.5% accuracy for KKC operations.
            </p>
          </Card>

          <Card className="p-6 gradient-card shadow-medium hover:shadow-glow transition-all">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Operational Efficiency</h3>
            <p className="text-muted-foreground">
              Reduce manual processing time for audit and tax preparation workflows by up to 80%.
            </p>
          </Card>

          <Card className="p-6 gradient-card shadow-medium hover:shadow-glow transition-all">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Secure & Confidential</h3>
            <p className="text-muted-foreground">
              Enterprise-grade security ensuring all client data remains confidential and protected within KKC systems.
            </p>
          </Card>
        </div>

        {/* Document Types */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">KKC & Co Document Processing</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { name: "Client Tax Returns", icon: "📄" },
              { name: "Audit Documentation", icon: "📊" },
              { name: "Financial Statements", icon: "💰" },
              { name: "Bank Reconciliations", icon: "🏦" },
              { name: "Expense Reports", icon: "🧾" },
              { name: "Legal Contracts", icon: "📝" },
              { name: "Compliance Documents", icon: "🛡️" },
              { name: "Client Invoices", icon: "💼" },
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