import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { 
  Target, 
  Users, 
  TrendingUp, 
  Zap, 
  Shield, 
  BarChart3,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Database,
  Search,
  UserCheck,
  Brain,
  Rocket,
  Eye,
  Globe,
  LineChart,
  Award,
  Phone,
  Mail,
  Calendar,
  MessageSquare,
  Settings,
  Network,
  Bot,
  Lightbulb,
  Star,
  Cpu,
  Link,
  Play,
  Clock
} from 'lucide-react';
import LeadEnrichmentFlow from '@/components/flow/LeadEnrichmentFlow';
import AiWorkflowDiagram from '@/components/advanced/AiWorkflowDiagram';
import InteractiveFeatures from '@/components/advanced/InteractiveFeatures';
import WorkflowProcess from '@/components/advanced/WorkflowProcess';
import ProductToLeadWorkflow from '@/components/advanced/ProductToLeadWorkflow';
import IntegrationsShowcase from '@/components/advanced/IntegrationsShowcase';

const LandingPage = () => {
  const navigate = useNavigate();

  const coreCapabilities = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Intelligent Lead Discovery",
      description: "Simply describe your product - our AI analyzes and discovers target personas, companies, and decision-makers automatically",
      features: ["Product-to-persona matching", "Automatic target identification", "Intent-based discovery"]
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "95% Accurate Lead Scoring",
      description: "Advanced AI algorithms provide precise lead scoring with detailed 'company fit' analysis and conversion probability",
      features: ["Real-time scoring algorithms", "Fit analysis explanations", "Conversion probability metrics"]
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Complete Contact Enrichment",
      description: "Access verified phone numbers, LinkedIn profiles, official emails, and comprehensive business intelligence",
      features: ["Verified contact data", "Social media profiles", "Business intelligence"]
    }
  ];

  const aiFeatures = [
    {
      icon: <Cpu className="h-6 w-6" />,
      title: "End-to-End AI Agent",
      description: "Complete marketing & sales automation from prospect discovery to conversion with intelligent decision-making"
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Smart Product Analysis", 
      description: "AI understands your product and automatically identifies target markets, personas, and ideal customer profiles"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Real-Time Data Processing",
      description: "Access live market data, company updates, and contact information with 95% accuracy guarantee"
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "Multi-Channel Enrichment",
      description: "Engage leads via email scheduling, WhatsApp messaging, and personalized outreach sequences"
    },
    {
      icon: <Link className="h-6 w-6" />,
      title: "Universal Integrations",
      description: "Connect with Gmail, Google Calendar, CRM systems, and 50+ tools for seamless workflow automation"
    },
    {
      icon: <Settings className="h-6 w-6" />,
      title: "Dynamic Scheduling",
      description: "AI-powered meeting scheduling, email template creation, and automated follow-up sequences"
    }
  ];

  const connectors = [
    { name: "Gmail", icon: <Mail className="h-5 w-5" /> },
    { name: "Google Calendar", icon: <Calendar className="h-5 w-5" /> },
    { name: "LinkedIn", icon: <Users className="h-5 w-5" /> },
    { name: "WhatsApp", icon: <MessageSquare className="h-5 w-5" /> },
    { name: "CRM Systems", icon: <Database className="h-5 w-5" /> },
    { name: "Phone Systems", icon: <Phone className="h-5 w-5" /> }
  ];

  const stats = [
    { 
      number: "95%", 
      label: "Data Accuracy", 
      icon: <Award className="h-6 w-6" />, 
      highlight: true,
      badge: "Industry Leading"
    },
    { 
      number: "2 Sec", 
      label: "Processing Time", 
      icon: <Zap className="h-6 w-6" />,
      highlight: false
    },
    { 
      number: "50M+", 
      label: "Global Contacts", 
      icon: <Globe className="h-6 w-6" />,
      highlight: false
    },
    { 
      number: "10K+", 
      label: "Companies", 
      icon: <Users className="h-6 w-6" />,
      highlight: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10">
      {/* GitHub-Inspired Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <nav className="section-container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-primary to-primary-dark">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-semibold tracking-tight">MarkAssist</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/login')}
              className="text-muted-foreground hover:text-foreground"
            >
              Sign in
            </Button>
            <Button 
              onClick={() => navigate('/register')}
              className="github-button-primary"
            >
              Get started
            </Button>
          </div>
        </nav>
      </header>

      {/* Premium Hero Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 grid-lines opacity-30"></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-secondary/5"></div>
        
        <div className="section-wrapper">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 animate-fade-up">
              <div className="status-badge">
                <Bot className="h-4 w-4" />
                AI-powered marketing intelligence
              </div>
            </div>
            
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground sm:text-7xl animate-fade-up" style={{animationDelay: '0.1s'}}>
              Describe Your Product.{' '}
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient-x">
                MarkAssist Finds Your Customers.
              </span>
            </h1>
            
            <p className="mb-10 text-xl leading-8 text-muted-foreground animate-fade-up max-w-3xl mx-auto" style={{animationDelay: '0.2s'}}>
              MarkAssist's advanced AI analyzes your product, identifies target personas, 
              discovers decision-makers, and delivers verified contact data with 95% accuracy. 
              Complete sales pipeline in under 2 seconds.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center mb-16 animate-fade-up" style={{animationDelay: '0.3s'}}>
              <Button 
                size="lg"
                onClick={() => navigate('/register')}
                className="btn-primary h-14 px-12 text-lg shadow-xl hover:shadow-2xl"
              >
                Start free trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => navigate('/login')}
                className="btn-outline h-14 px-12 text-lg"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch demo
              </Button>
            </div>
          </div>
          
          {/* Enhanced Stats Section */}
          <div className="mx-auto mt-20 max-w-6xl">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="group text-center p-8 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg animate-fade-up"
                  style={{animationDelay: `${0.4 + index * 0.1}s`}}
                >
                  {/* Icon */}
                  <div className="mb-6 flex justify-center">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent text-primary group-hover:from-primary group-hover:to-secondary group-hover:text-white transition-all duration-300 shadow-sm">
                      {stat.icon}
                    </div>
                  </div>
                  
                  {/* Number */}
                  <div className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-br from-foreground to-foreground/80 bg-clip-text text-transparent group-hover:from-primary group-hover:to-secondary transition-all duration-300">
                    {stat.number}
                  </div>
                  
                  {/* Label */}
                  <div className="text-muted-foreground font-medium mb-3 group-hover:text-foreground transition-colors">
                    {stat.label}
                  </div>
                  
                  {/* Badge for highlighted stat */}
                  {stat.highlight && stat.badge && (
                    <div className="mt-3">
                      <Badge className="bg-primary/10 text-primary border-primary/20 text-xs px-3 py-1 font-semibold">
                        {stat.badge}
                      </Badge>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {/* Bottom accent line */}
            <div className="mt-12 flex justify-center">
              <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-primary rounded-full opacity-60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Workflow Process */}
      <section className="py-24 sm:py-32 bg-muted/30">
        <div className="section-wrapper">
          <WorkflowProcess />
        </div>
      </section>

      {/* Product to Lead Workflow */}
      <section className="py-24 sm:py-32">
        <div className="section-wrapper">
          <ProductToLeadWorkflow />
        </div>
      </section>

      {/* Advanced Features Section */}
      <section className="py-24 sm:py-32">
        <div className="section-wrapper">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <div className="status-badge mb-8">
              <Cpu className="h-4 w-4" />
              Enterprise capabilities
            </div>
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Everything you need to scale your pipeline
            </h2>
            <p className="text-xl leading-8 text-muted-foreground">
              From AI-powered lead discovery to automated outreach, 
              MarkAssist handles your entire marketing workflow with enterprise-grade precision.
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-7xl">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {coreCapabilities.map((capability, index) => (
                <div key={index} className="premium-card p-8 group animate-fade-up" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary group-hover:from-primary group-hover:to-secondary group-hover:text-white transition-all duration-300">
                      {capability.icon}
                    </div>
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {capability.title}
                  </h3>
                  <p className="mb-4 text-muted-foreground">
                    {capability.description}
                  </p>
                  <ul className="space-y-2">
                    {capability.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle className="mr-3 h-4 w-4 flex-shrink-0 text-secondary" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Demo Section */}
      <section className="py-24 sm:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="section-wrapper">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="lg:pr-8 animate-slide-left">
              <div className="status-badge mb-8">
                <Brain className="h-4 w-4" />
                AI-powered workflow
              </div>
              <h2 className="mb-6 text-4xl font-bold tracking-tight text-foreground">
                From product description to qualified leads in seconds
              </h2>
              <p className="mb-8 text-xl leading-8 text-muted-foreground">
                Our advanced AI processes your input through multiple neural networks to deliver 
                verified prospects with detailed contact information and fit scores.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Describe your product</h3>
                    <p className="text-muted-foreground">Simple natural language description of what you offer</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-sm font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">AI analyzes and discovers</h3>
                    <p className="text-muted-foreground">Neural networks identify personas and find matching companies</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Qualified leads delivered</h3>
                    <p className="text-muted-foreground">Verified contact data with 95% accuracy and fit explanations</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Button className="btn-primary">
                  Try This Workflow
                  <Rocket className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="relative animate-fade-up">
              <Card className="premium-card overflow-hidden">
                <CardContent className="p-0">
                  <div className="code-terminal">
                    <div className="mb-4 flex items-center gap-2 border-b border-slate-700 pb-3">
                      <div className="flex gap-1.5">
                        <div className="h-3 w-3 rounded-full bg-red-500"></div>
                        <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                        <div className="h-3 w-3 rounded-full bg-green-500"></div>
                      </div>
                      <span className="text-sm text-slate-400">MarkAssist AI Pipeline</span>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="text-emerald-400">$ markassist analyze "B2B SaaS project management tool"</div>
                      <div className="text-slate-300">🔍 Analyzing product description...</div>
                      <div className="text-blue-400">✓ NLP Analysis Complete (0.2s)</div>
                      <div className="text-blue-400">✓ Persona Mapping: CTOs, Project Managers (0.3s)</div>
                      <div className="text-blue-400">✓ Company Discovery: 1,247 matches (0.8s)</div>
                      <div className="text-blue-400">✓ Contact Enrichment: 95% verified (0.1s)</div>
                      <div className="text-slate-300 mt-4">📊 Results:</div>
                      <div className="pl-4 space-y-1">
                        <div className="text-green-400">📧 john.smith@techcorp.com</div>
                        <div className="text-green-400">📞 +1-555-0123 (verified)</div>
                        <div className="text-green-400">💼 CTO at TechCorp Inc.</div>
                        <div className="text-yellow-400">⭐ Fit Score: 94% (High Intent)</div>
                      </div>
                      <div className="text-emerald-400 animate-pulse">✨ 423 qualified leads ready for outreach</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Showcase */}
      <section className="py-24 sm:py-32">
        <div className="section-wrapper">
          <IntegrationsShowcase />
        </div>
      </section>

      {/* Advanced Performance Metrics Section */}
      <section className="py-32 px-4 bg-gradient-to-br from-background to-primary/5">
        <div className="container mx-auto text-center">
          <Badge className="mb-8 bg-primary/10 text-primary border-primary/30 px-6 py-3 text-base">
            <BarChart3 className="h-5 w-5 mr-2" />
            Enterprise Performance
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            Industry-Leading AI Accuracy & Speed
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-16">
            Advanced neural networks and machine learning models deliver unmatched 
            precision in lead discovery and data enrichment.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { metric: "95%", label: "AI Accuracy", sublabel: "Lead scoring precision", icon: <Target className="h-8 w-8" /> },
              { metric: "2s", label: "Processing Speed", sublabel: "Real-time analysis", icon: <Zap className="h-8 w-8" /> },
              { metric: "50M+", label: "Database Records", sublabel: "Global contact data", icon: <Database className="h-8 w-8" /> },
              { metric: "24/7", label: "AI Monitoring", sublabel: "Continuous updates", icon: <Bot className="h-8 w-8" /> }
            ].map((item, index) => (
              <Card key={index} className="luxury-card group hover:glow-card transition-all duration-700">
                <CardContent className="p-10 text-center">
                  <div className="p-6 bg-gradient-to-br from-primary/20 to-primary/30 rounded-3xl text-primary mb-6 mx-auto w-fit group-hover:scale-110 transition-transform duration-500 shadow-luxury">
                    {item.icon}
                  </div>
                  <div className="text-5xl font-bold text-primary mb-3 animate-pulse-glow">{item.metric}</div>
                  <div className="text-lg font-bold text-foreground mb-2">{item.label}</div>
                  <div className="text-sm text-muted-foreground">{item.sublabel}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Benefits Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <Badge className="mb-8 bg-secondary/10 text-secondary border-secondary/20 px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                Enterprise-Grade Results
              </Badge>
              
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
                Transform Your Marketing Pipeline
              </h2>
              
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
                Join 10,000+ marketing professionals who've revolutionized their growth strategy with MarkAssist's 
                comprehensive AI platform. Experience measurable results from day one.
              </p>

              <div className="space-y-6 mb-12">
                {[
                  { 
                    text: "95% accurate lead discovery with verified contact data",
                    icon: <Star className="h-5 w-5" />
                  },
                  { 
                    text: "Real-time product analysis and target persona identification",
                    icon: <Brain className="h-5 w-5" />
                  },
                  { 
                    text: "Automated email sequences, WhatsApp outreach, and meeting scheduling",
                    icon: <MessageSquare className="h-5 w-5" />
                  },
                  { 
                    text: "Dynamic CRM integration with lead scoring and fit analysis",
                    icon: <Database className="h-5 w-5" />
                  },
                  { 
                    text: "Multi-channel connector ecosystem (Gmail, Calendar, LinkedIn+)",
                    icon: <Network className="h-5 w-5" />
                  },
                  { 
                    text: "Enterprise security with SOC 2 compliance and data protection",
                    icon: <Shield className="h-5 w-5" />
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                      {benefit.icon}
                    </div>
                    <span className="text-foreground text-lg group-hover:text-primary transition-colors leading-relaxed">
                      {benefit.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={() => navigate('/register')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="px-8 py-4 text-lg border-2 border-primary/30 text-primary hover:bg-primary/5"
                >
                  Watch Demo
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-12 border border-primary/20">
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Bot className="h-6 w-6 text-primary" />
                      <span className="font-bold text-foreground text-lg">AI Marketing Dashboard</span>
                    </div>
                    <Badge className="bg-primary text-primary-foreground">Live</Badge>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground font-medium">Lead Generation Progress</span>
                        <span className="text-foreground font-bold">95%</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-primary via-primary-soft to-secondary w-[95%] rounded-full relative">
                          <div className="absolute right-0 top-0 h-full w-2 bg-white/30 animate-pulse"></div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/10 group cursor-pointer hover:border-primary/30 transition-all">
                        <div className="text-3xl font-bold text-primary group-hover:scale-110 transition-transform">3,247</div>
                        <div className="text-sm text-muted-foreground">Qualified Leads</div>
                        <div className="flex items-center mt-2 text-xs text-primary">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          +24% today
                        </div>
                      </div>
                      <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/10 group cursor-pointer hover:border-primary/30 transition-all">
                        <div className="text-3xl font-bold text-secondary group-hover:scale-110 transition-transform">95%</div>
                        <div className="text-sm text-muted-foreground">AI Accuracy</div>
                        <div className="flex items-center mt-2 text-xs text-secondary">
                          <Award className="h-3 w-3 mr-1" />
                          Verified
                        </div>
                      </div>
                    </div>

                    <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-foreground">Active Integrations</span>
                        <Badge className="bg-secondary/10 text-secondary text-xs">6 Connected</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {connectors.slice(0, 3).map((connector, index) => (
                          <div key={index} className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <div className="text-primary">{connector.icon}</div>
                            <span className="truncate">{connector.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1),transparent_70%)]"></div>
        
        <div className="container mx-auto text-center relative">
          <Badge className="mb-8 bg-primary/10 text-primary border-primary/20 px-6 py-3 text-base">
            <Rocket className="h-4 w-4 mr-2" />
            Transform Your Marketing Today
          </Badge>
          
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8 leading-tight">
            Ready to 10x Your Lead Generation?
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
            Join 10,000+ marketing professionals who've revolutionized their pipeline with MarkAssist's 
            comprehensive AI platform. <span className="text-primary font-semibold">Start generating qualified leads in under 2 minutes.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button 
              size="lg" 
              onClick={() => navigate('/register')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-xl font-bold shadow-2xl group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-soft to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center">
                Start Free Trial - 30 Credits
                <Sparkles className="ml-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
              </span>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => navigate('/login')}
              className="px-12 py-6 text-xl border-2 border-primary/40 hover:border-primary hover:bg-primary/10 text-primary font-bold"
            >
              Sign In
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="max-w-4xl mx-auto">
            <p className="text-muted-foreground text-sm mb-6">Trusted by marketing teams at</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
              {["Fortune 500", "Tech Startups", "Agencies", "Enterprise"].map((company, index) => (
                <div key={index} className="text-muted-foreground font-semibold">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background/80 backdrop-blur-sm py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-primary-soft rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">MarkAssist by TaskForge</span>
            </div>
            
            <div className="text-muted-foreground text-center md:text-right">
              <p>&copy; 2024 MarkAssist. All rights reserved.</p>
              <p className="text-sm mt-1">AI-Powered Marketing Intelligence Platform</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;