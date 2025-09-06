import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Target, 
  Database, 
  Mail, 
  ArrowRight,
  CheckCircle,
  Clock,
  Brain,
  Calendar,
  Sparkles,
  Zap,
  Bot,
  Users,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const ProductToLeadWorkflow = () => {
  const [activeStep, setActiveStep] = useState(4); // Set to show all steps as active
  const [isAnimating, setIsAnimating] = useState(false);

  const workflowSteps = [
    {
      id: 1,
      title: "Product Description Input",
      subtitle: "Natural Language Processing",
      description: "AI analyzes your product description using advanced NLP to understand features, benefits, and target market",
      icon: <FileText className="h-6 w-6" />,
      color: "from-violet-500 via-purple-500 to-indigo-500",
      bgGlow: "bg-violet-500/20",
      textColor: "text-violet-300",
      example: "B2B SaaS project management tool with team collaboration features",
      processing: [
        "Natural Language Processing",
        "Feature extraction", 
        "Market categorization",
        "Intent analysis"
      ],
      metrics: { time: "0.2s", accuracy: "99%" }
    },
    {
      id: 2,
      title: "Lead Search Initiation", 
      subtitle: "AI-Powered Discovery",
      description: "System performs intelligent searching across databases to identify potential customers matching your product profile",
      icon: <Search className="h-6 w-6" />,
      color: "from-cyan-400 via-blue-500 to-indigo-600",
      bgGlow: "bg-cyan-500/20",
      textColor: "text-cyan-300",
      example: "Searching 50M+ companies for project management software buyers",
      processing: [
        "Database query optimization",
        "Industry filtering",
        "Company size matching", 
        "Technology stack analysis"
      ],
      metrics: { time: "0.8s", searched: "50M+" }
    },
    {
      id: 3,
      title: "Lead Discovery & Qualification",
      subtitle: "Smart Lead Identification", 
      description: "AI finds and qualifies potential leads based on company fit, budget, and decision-making authority",
      icon: <Target className="h-6 w-6" />,
      color: "from-emerald-400 via-teal-500 to-green-600",
      bgGlow: "bg-emerald-500/20",
      textColor: "text-emerald-300",
      example: "1,247 companies found, 423 qualified as high-fit prospects",
      processing: [
        "Lead scoring algorithm",
        "Fit analysis",
        "Budget qualification",
        "Decision maker identification"
      ],
      metrics: { time: "0.5s", qualified: "423" }
    },
    {
      id: 4,
      title: "Contact Enrichment",
      subtitle: "Data Verification & Enhancement",
      description: "System enriches contact information with verified emails, phone numbers, and LinkedIn profiles",
      icon: <Database className="h-6 w-6" />,
      color: "from-orange-400 via-amber-500 to-yellow-500",
      bgGlow: "bg-orange-500/20",
      textColor: "text-orange-300",
      example: "Contact data verified for 95% of qualified leads with complete profiles",
      processing: [
        "Email verification",
        "Phone number validation",
        "LinkedIn profile matching",
        "Social media enrichment"
      ],
      metrics: { time: "0.3s", verified: "95%" }
    },
    {
      id: 5,
      title: "Email Scheduling & Automation",
      subtitle: "Personalized Outreach Campaign",
      description: "AI schedules personalized email campaigns and follow-up sequences for maximum engagement",
      icon: <Mail className="h-6 w-6" />,
      color: "from-rose-400 via-pink-500 to-purple-600",
      bgGlow: "bg-rose-500/20",
      textColor: "text-rose-300",
      example: "423 personalized emails scheduled with smart follow-up sequences",
      processing: [
        "Email personalization",
        "Send time optimization",
        "Follow-up sequencing",
        "Campaign scheduling"
      ],
      metrics: { time: "0.2s", scheduled: "423" }
    }
  ];

  const startAnimation = () => {
    setIsAnimating(true);
    setActiveStep(0);
    
    const interval = setInterval(() => {
      setActiveStep(prev => {
        if (prev >= workflowSteps.length - 1) {
          clearInterval(interval);
          setIsAnimating(false);
          // Keep all steps highlighted after animation
          return workflowSteps.length - 1;
        }
        return prev + 1;
      });
    }, 1500); // Faster animation
  };

  return (
    <div className="max-w-7xl mx-auto py-20 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Header */}
      <div className="text-center mb-20 relative z-10">
        <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-full border border-primary/20 backdrop-blur-sm">
          <div className="relative">
            <Brain className="h-5 w-5 text-primary" />
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-md animate-pulse"></div>
          </div>
          <span className="text-primary font-semibold">AI Workflow Engine</span>
          <Sparkles className="h-4 w-4 text-secondary animate-pulse" />
        </div>
        
        <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-8 leading-tight">
          From Product Description to{' '}
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient-x">
            Scheduled Outreach
          </span>
        </h2>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed">
          Watch how our <span className="text-primary font-semibold">AI transforms</span> a simple product description into 
          <span className="text-secondary font-semibold"> qualified leads</span> with scheduled email campaigns in 
          <span className="text-accent font-semibold"> under 2 seconds</span>.
        </p>
        
        <Button 
          onClick={startAnimation} 
          size="lg"
          className="mb-16 px-12 py-6 text-lg font-bold bg-gradient-to-r from-primary via-secondary to-primary hover:shadow-2xl hover:shadow-primary/20 transform hover:scale-105 transition-all duration-300 relative group overflow-hidden"
          disabled={isAnimating}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-soft via-secondary-soft to-primary-soft opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <span className="relative flex items-center">
            {isAnimating ? (
              <>
                <Bot className="h-6 w-6 mr-3 animate-bounce" />
                AI Processing...
                <div className="ml-3 flex space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </>
            ) : (
              <>
                <Zap className="h-6 w-6 mr-3 group-hover:animate-pulse" />
                Watch Live Demo
                <ArrowRight className="h-6 w-6 ml-3 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </span>
        </Button>
      </div>

      {/* Workflow Steps */}
      <div className="space-y-12 relative z-10">
        {workflowSteps.map((step, index) => (
          <div key={step.id} className="relative group">
            {/* Floating Background Glow - Always visible */}
            <div className={`absolute inset-0 ${step.bgGlow} rounded-3xl blur-xl opacity-30 animate-pulse -z-10`}></div>
            
            {/* Step Card - Always highlighted */}
            <Card className={`transition-all duration-700 transform border-2 border-primary/40 shadow-2xl shadow-primary/10 scale-102 bg-gradient-to-br from-background via-background to-primary/5 hover:scale-105 hover:shadow-xl ${
              activeStep === index ? 'animate-pulse-glow ring-2 ring-primary/20' : ''
            }`}>
              <CardContent className="p-10">
                <div className="grid lg:grid-cols-5 gap-8 items-center">
                  {/* Step Icon & Number - Always active styling */}
                  <div className="lg:col-span-1 flex flex-col items-center lg:items-start relative">
                    <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-2xl mb-6 relative overflow-hidden group-hover:scale-110 transition-transform duration-300`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                      <div className="relative z-10">
                        {step.icon}
                      </div>
                      <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-white to-primary/90 text-primary rounded-full flex items-center justify-center text-lg font-bold shadow-lg border-2 border-white">
                        {step.id}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent animate-pulse"></div>
                    </div>
                    
                    {/* Always show complete status */}
                    <div className="flex flex-col items-center">
                      <CheckCircle className="h-8 w-8 text-primary animate-scale-in mb-2" />
                      <div className="text-xs font-semibold text-primary uppercase tracking-wider">Complete</div>
                    </div>
                    
                    {/* Highlight ring */}
                    <div className="absolute -top-2 -left-2 -right-2 -bottom-2 rounded-3xl border-2 border-primary/30 animate-pulse"></div>
                  </div>

                  {/* Step Content */}
                  <div className="lg:col-span-4">
                    <div className="mb-8">
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-3xl font-bold text-foreground">
                          {step.title}
                        </h3>
                        {activeStep === index && (
                          <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                            <span className="text-xs font-semibold text-primary uppercase">Processing</span>
                          </div>
                        )}
                      </div>
                      
                      <div className={`inline-block px-4 py-2 rounded-xl text-sm font-semibold mb-4 ${step.bgGlow} ${step.textColor} border border-current/20`}>
                        {step.subtitle}
                      </div>
                      
                      <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                        {step.description}
                      </p>
                    </div>

                    {/* Example Input/Output */}
                    <div className="mb-8">
                      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 border border-slate-700/50 shadow-2xl">
                        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-500 to-transparent"></div>
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="ml-4 text-slate-400 text-sm font-mono">MarkAssist AI Terminal</span>
                        </div>
                        <div className="font-mono">
                          <div className="text-emerald-400 text-sm mb-2 flex items-center gap-2">
                            <span>$</span>
                            <span>markassist process --step {step.id}</span>
                            {activeStep === index && (
                              <div className="w-2 h-4 bg-emerald-400 animate-pulse"></div>
                            )}
                          </div>
                          <div className="text-slate-300 text-sm leading-relaxed">
                            {step.example}
                          </div>
                        </div>
                        {activeStep === index && (
                          <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent animate-pulse"></div>
                        )}
                      </div>
                    </div>

                    {/* Processing Steps - Always visible */}
                    <div className="mb-8 animate-fade-in">
                      <div className="flex items-center gap-3 mb-4">
                        <Bot className="h-5 w-5 text-primary animate-pulse" />
                        <h4 className="font-bold text-foreground text-lg">AI Processing Pipeline:</h4>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        {step.processing.map((process, idx) => (
                          <div key={idx} className="relative group">
                            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-muted/30 to-muted/50 rounded-xl border border-primary/30 hover:border-primary/50 transition-all duration-300 shadow-lg">
                              <div className="relative">
                                <div className="w-3 h-3 bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse"></div>
                                <div className="absolute inset-0 bg-primary/30 rounded-full blur-sm animate-pulse"></div>
                              </div>
                              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                {process}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-6">
                      {Object.entries(step.metrics).map(([key, value]) => (
                        <div key={key} className="relative group">
                          <div className="text-center p-6 bg-gradient-to-br from-secondary/10 via-primary/10 to-accent/10 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-300 hover:shadow-lg shadow-md">
                            <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                              {value}
                            </div>
                            <div className="text-sm text-muted-foreground capitalize font-semibold tracking-wider">
                              {key}
                            </div>
                          </div>
                          {/* Always show glow */}
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl blur-xl -z-10 opacity-50"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Connection Flow - Always active */}
            {index < workflowSteps.length - 1 && (
              <div className="flex justify-center py-8 relative">
                <div className="flex flex-col items-center">
                  {/* Animated Flow Line - Always highlighted */}
                  <div className="w-1 h-16 rounded-full bg-gradient-to-b from-primary via-secondary to-primary animate-pulse"></div>
                  
                  {/* Flow Icon - Always active */}
                  <div className="relative my-4 p-3 rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/20 animate-bounce">
                    <ArrowRight className="h-6 w-6" />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full"></div>
                  </div>
                  
                  {/* Bottom Flow Line - Always highlighted */}
                  <div className="w-1 h-16 rounded-full bg-gradient-to-b from-primary via-secondary to-primary animate-pulse"></div>
                </div>
                
                {/* Side Particles - Always visible */}
                <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-primary/60 rounded-full animate-ping" style={{animationDelay: '0s'}}></div>
                <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-secondary/60 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-accent/60 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Results Summary */}
      <div className="mt-24 relative">
        {/* Background Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 rounded-3xl blur-3xl"></div>
        
        <Card className="relative overflow-hidden transition-all duration-1000 transform animate-fade-in scale-100 shadow-2xl shadow-primary/20">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10"></div>
          
          <CardContent className="relative p-16 text-center text-white">
            {/* Header */}
            <div className="mb-12">
              <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-white/10 rounded-full border border-white/20 backdrop-blur-sm">
                <Sparkles className="h-5 w-5 animate-pulse" />
                <span className="font-semibold">Workflow Complete</span>
                <CheckCircle className="h-5 w-5" />
              </div>
              
              <h3 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Mission Accomplished!
              </h3>
              <p className="text-xl opacity-90 max-w-3xl mx-auto">
                Your product description has been transformed into a complete lead generation and outreach system
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div className="group">
                <div className="relative mb-4">
                  <Clock className="h-12 w-12 mx-auto opacity-90 group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="text-4xl font-bold mb-2">2.0s</div>
                <div className="text-sm opacity-80 font-medium">Total Processing Time</div>
              </div>
              
              <div className="group">
                <div className="relative mb-4">
                  <Users className="h-12 w-12 mx-auto opacity-90 group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="text-4xl font-bold mb-2">423</div>
                <div className="text-sm opacity-80 font-medium">Qualified Leads</div>
              </div>
              
              <div className="group">
                <div className="relative mb-4">
                  <TrendingUp className="h-12 w-12 mx-auto opacity-90 group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-sm opacity-80 font-medium">Data Accuracy</div>
              </div>
              
              <div className="group">
                <div className="relative mb-4">
                  <Calendar className="h-12 w-12 mx-auto opacity-90 group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="text-4xl font-bold mb-2">423</div>
                <div className="text-sm opacity-80 font-medium">Emails Scheduled</div>
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-6">
              <p className="text-xl opacity-90 mb-8">
                Ready to launch your AI-powered lead generation campaign?
              </p>
              
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/95 font-bold px-12 py-6 text-lg shadow-2xl hover:shadow-white/20 transform hover:scale-105 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative flex items-center">
                  <Zap className="mr-3 h-6 w-6 group-hover:animate-pulse" />
                  Start Your Campaign Now
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProductToLeadWorkflow;