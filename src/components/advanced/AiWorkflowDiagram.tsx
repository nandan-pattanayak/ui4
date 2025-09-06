import React from 'react';
import { 
  FileText, 
  Brain, 
  Search, 
  Target, 
  Database, 
  Phone, 
  Mail, 
  MessageSquare,
  TrendingUp,
  CheckCircle,
  Zap,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const AiWorkflowDiagram = () => {
  const workflowSteps = [
    {
      id: 1,
      category: "Input Analysis",
      title: "Product Description Processing",
      description: "AI analyzes your product description using NLP and semantic understanding",
      icon: <FileText className="h-6 w-6" />,
      details: ["Natural Language Processing", "Semantic Analysis", "Context Understanding"],
      color: "from-blue-500 to-blue-600",
      delay: 0
    },
    {
      id: 2,
      category: "Intelligence Engine",
      title: "AI Persona & Market Mapping",
      description: "Advanced algorithms identify target personas and market segments",
      icon: <Brain className="h-6 w-6" />,
      details: ["Persona Identification", "Market Segmentation", "Behavioral Analysis"],
      color: "from-blue-600 to-blue-700",
      delay: 200
    },
    {
      id: 3,
      category: "Discovery Phase",
      title: "Real-Time Lead Discovery",
      description: "AI scours 50M+ database to find matching companies and decision-makers",
      icon: <Search className="h-6 w-6" />,
      details: ["Company Matching", "Decision-Maker ID", "Real-Time Data"],
      color: "from-blue-700 to-blue-800",
      delay: 400
    },
    {
      id: 4,
      category: "Scoring & Analysis",
      title: "Lead Scoring & Fit Analysis",
      description: "95% accurate scoring with detailed explanations of company fit",
      icon: <Target className="h-6 w-6" />,
      details: ["AI Scoring Algorithm", "Fit Explanations", "Probability Metrics"],
      color: "from-blue-800 to-blue-900",
      delay: 600
    },
    {
      id: 5,
      category: "Enrichment",
      title: "Contact Data Enrichment",
      description: "Verified phone numbers, emails, LinkedIn profiles, and business intelligence",
      icon: <Database className="h-6 w-6" />,
      details: ["Verified Phone Numbers", "Email Addresses", "Social Profiles"],
      color: "from-blue-900 to-indigo-900",
      delay: 800
    },
    {
      id: 6,
      category: "Automation",
      title: "Multi-Channel Outreach",
      description: "Automated email sequences, WhatsApp messaging, and meeting scheduling",
      icon: <MessageSquare className="h-6 w-6" />,
      details: ["Email Automation", "WhatsApp Integration", "Calendar Scheduling"],
      color: "from-indigo-900 to-purple-900",
      delay: 1000
    }
  ];

  return (
    <div className="relative max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <Badge className="mb-6 bg-primary/10 text-primary border-primary/30 px-6 py-3 text-base">
          <Brain className="h-5 w-5 mr-2" />
          Advanced AI Workflow Engine
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
          From Product Description to Qualified Leads
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Our sophisticated AI processes your input through 6 advanced stages to deliver 
          95% accurate, verified leads ready for conversion.
        </p>
      </div>

      {/* Workflow Steps */}
      <div className="space-y-8">
        {workflowSteps.map((step, index) => (
          <div 
            key={step.id} 
            className="animate-fade-in-up opacity-0"
            style={{ 
              animationDelay: `${step.delay}ms`,
              animationFillMode: 'forwards' 
            }}
          >
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Step Number & Visual */}
              <div className="lg:col-span-1 flex flex-col items-center lg:items-start">
                <div className="relative mb-6">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-luxury animate-pulse-glow`}>
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    {step.id}
                  </div>
                </div>
                <Badge className="bg-secondary text-secondary-foreground text-xs px-3 py-1">
                  {step.category}
                </Badge>
              </div>

              {/* Content */}
              <div className="lg:col-span-2">
                <Card className="luxury-card group hover:scale-102 transition-all duration-500">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                      {index < workflowSteps.length - 1 && (
                        <ArrowRight className="h-6 w-6 text-primary ml-4 animate-float" />
                      )}
                    </div>

                    {/* Details Grid */}
                    <div className="grid md:grid-cols-3 gap-4">
                      {step.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center space-x-3 p-3 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm font-medium text-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Connection Line */}
            {index < workflowSteps.length - 1 && (
              <div className="flex justify-center py-8">
                <div className="flex flex-col items-center">
                  <div className="w-0.5 h-12 bg-gradient-to-b from-primary to-primary-dark"></div>
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  <div className="w-0.5 h-12 bg-gradient-to-b from-primary-dark to-primary"></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Results Summary */}
      <div className="mt-20">
        <Card className="glow-card">
          <CardContent className="p-12 text-center">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">2s</div>
                <div className="text-muted-foreground">Processing Time</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">95%</div>
                <div className="text-muted-foreground">Accuracy Rate</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">50M+</div>
                <div className="text-muted-foreground">Database Records</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">6</div>
                <div className="text-muted-foreground">AI Processes</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-2 text-primary">
              <Zap className="h-5 w-5" />
              <span className="font-semibold">Powered by Advanced Machine Learning & Neural Networks</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AiWorkflowDiagram;