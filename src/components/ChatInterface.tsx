import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, FileText, Calculator, Receipt, Building, User } from "lucide-react";
import slikkAiLogo from "@/assets/slikk-ai-logo.png";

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

const getSpecificResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('tax')) {
    return `I've completed the analysis of your tax document. Here's a comprehensive breakdown:

**Document Overview:**
• Document Type: Form 1040 - Individual Tax Return
• Tax Year: 2024
• Filing Status: Single
• Processing Date: ${new Date().toLocaleDateString()}
• Confidence Score: 99.2%

**Income Analysis:**
• Total Income: ₹2,450,000
  - Salary Income: ₹2,200,000
  - Interest Income: ₹150,000
  - Capital Gains: ₹100,000

**Deductions Identified:**
• Standard Deduction: ₹50,000
• Professional Tax: ₹2,500
• Home Loan Interest (80C): ₹200,000
• Medical Insurance (80D): ₹25,000
• **Total Deductions: ₹277,500**

**Tax Computation:**
• Gross Tax Liability: ₹312,500
• Less: Deductions: ₹277,500
• **Net Tax Payable: ₹35,000**
• TDS Already Paid: ₹40,000
• **Refund Due: ₹5,000**

**Potential Savings Opportunities:**
⚠️ Additional ₹50,000 can be invested in ELSS to maximize 80C benefits
⚠️ Consider NPS contribution for additional ₹50,000 deduction under 80CCD(1B)

Would you like me to generate a detailed tax planning report or export this summary?`;
  }
  
  if (lowerMessage.includes('audit')) {
    return `I've analyzed the audit report. Here's a comprehensive summary:

**Audit Overview:**
• Company: ABC Manufacturing Ltd.
• Audit Period: FY 2023-24
• Audit Type: Statutory Financial Audit
• Auditor: KKC & Co
• Report Date: ${new Date().toLocaleDateString()}
• Overall Opinion: Unqualified with emphasis of matter

**Financial Highlights:**
• Total Revenue: ₹45.2 Cr (↑ 12% YoY)
• Total Expenses: ₹38.7 Cr
• Net Profit: ₹6.5 Cr (↑ 18% YoY)
• Total Assets: ₹62.3 Cr
• Total Liabilities: ₹28.1 Cr

**Critical Findings:**
🔴 **Material Issues (2):**
1. Inventory valuation method changed without disclosure - Impact: ₹2.3 Cr
2. Related party transactions inadequately disclosed - 15 transactions worth ₹8.5 Cr

🟡 **Moderate Issues (4):**
1. Internal control weakness in procurement process
2. Delays in accounts receivable collection (avg 75 days)
3. Fixed asset register reconciliation gaps
4. GST input credit documentation incomplete

🟢 **Compliance Status:**
✓ Companies Act 2013: Compliant
✓ Income Tax Act: Compliant
✓ GST Returns: Filed on time
⚠️ TDS Returns: 2 months delayed

**Key Recommendations:**
1. Implement automated inventory tracking system
2. Establish formal related party transaction policy
3. Strengthen procurement controls with dual authorization
4. Deploy AR collection automation
5. Complete GST documentation within 30 days

Would you like detailed remediation plans or export this audit summary?`;
  }
  
  if (lowerMessage.includes('invoice')) {
    return `I've processed the invoice and extracted all relevant details:

**Invoice Details:**
• Invoice Number: INV-2024-08756
• Invoice Date: ${new Date().toLocaleDateString()}
• Due Date: ${new Date(Date.now() + 30*24*60*60*1000).toLocaleDateString()}
• Payment Terms: Net 30 Days
• Currency: INR

**Vendor Information:**
• Vendor Name: TechSupply Solutions Pvt Ltd
• GSTIN: 29AABCT1332L1Z5
• Address: 45 MG Road, Bangalore - 560001
• Contact: +91 80 2234 5678
• Email: accounts@techsupply.in

**Line Items:**

| Item | Description | Qty | Rate | GST | Amount |
|------|-------------|-----|------|-----|--------|
| TS-001 | Dell Latitude Laptops | 10 | ₹65,000 | 18% | ₹7,67,000 |
| TS-045 | HP LaserJet Printers | 3 | ₹28,000 | 18% | ₹99,120 |
| SW-234 | MS Office 365 Licenses | 10 | ₹4,200 | 18% | ₹49,560 |

**Amount Breakdown:**
• Subtotal: ₹8,72,000
• CGST @ 9%: ₹78,480
• SGST @ 9%: ₹78,480
• **Total Amount: ₹10,28,960**
• Round Off: ₹0.40
• **Net Payable: ₹10,29,000**

**Payment Details:**
• Bank: HDFC Bank
• Account: 50200012345678
• IFSC: HDFC0001234
• Branch: MG Road, Bangalore

**Verification Status:**
✓ GSTIN Verified
✓ Line items match PO#PO-2024-1234
✓ Pricing approved
⚠️ Awaiting department head approval

Would you like to process payment or flag for review?`;
  }
  
  if (lowerMessage.includes('bank statement')) {
    return `I've analyzed the bank statement. Here's a detailed review:

**Account Information:**
• Account Holder: KKC & Co LLP
• Account Number: ****5678
• Bank: HDFC Bank, MG Road Branch
• Statement Period: ${new Date(Date.now() - 30*24*60*60*1000).toLocaleDateString()} to ${new Date().toLocaleDateString()}
• Account Type: Current Account

**Balance Summary:**
• Opening Balance: ₹45,23,450
• Total Credits: ₹87,65,300
• Total Debits: ₹82,12,180
• **Closing Balance: ₹50,76,570**

**Transaction Analysis:**
📊 **Total Transactions: 156**
• Credit Transactions: 68 (₹87.65 L)
• Debit Transactions: 88 (₹82.12 L)
• Average Daily Balance: ₹48.2 L

**Top Credits (Incoming):**
1. Client Payment - ABC Corp: ₹15,00,000
2. Client Payment - XYZ Ltd: ₹12,50,000
3. Professional Fees - DEF Industries: ₹8,75,000
4. Consultation Fees - GHI Group: ₹6,20,000
5. Interest Credited: ₹12,450

**Top Debits (Outgoing):**
1. Salary Payments: ₹28,50,000
2. Office Rent: ₹3,50,000
3. Professional Indemnity Insurance: ₹2,85,000
4. Software Subscriptions: ₹1,45,000
5. Utility Bills: ₹85,000

**Cash Flow Analysis:**
• Net Cash Flow: **+₹5,53,120** (Positive)
• Operating Cash Flow: Strong
• Collection Efficiency: 85%
• Average Collection Period: 32 days

**Unusual Activities Detected:**
⚠️ **3 transactions flagged for review:**
1. Large cash withdrawal: ₹5,00,000 on ${new Date(Date.now() - 5*24*60*60*1000).toLocaleDateString()} - Verify purpose
2. International wire transfer: $2,500 (₹2,08,750) - Confirm authorization
3. Payment reversal: ₹75,000 - Check with client

✓ **Compliance Check:**
• All GST payments made on time
• TDS deducted correctly
• No penalty charges
• No bounced transactions

**Reconciliation Status:**
• Bank charges matched: ✓
• All deposits accounted: ✓
• Outstanding cheques: 2 (₹1,25,000)
• Deposits in transit: 1 (₹3,50,000)

Would you like detailed transaction categorization or export this analysis?`;
  }
  
  return `I've analyzed your document and found the following key insights...`;
};

export const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm Slikk AI, your document analysis assistant for KKC & Co. Upload a document or ask me about tax documents, audit reports, invoices, or bank statements. How can I help you today?",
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
        content: getSpecificResponse(message),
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
                <div className="flex flex-col items-center flex-shrink-0">
                  <img 
                    src={slikkAiLogo} 
                    alt="Slikk AI" 
                    className="w-8 h-8 rounded-full object-contain bg-white"
                  />
                  <span className="text-[10px] text-muted-foreground mt-1 font-medium">Slikk AI</span>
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