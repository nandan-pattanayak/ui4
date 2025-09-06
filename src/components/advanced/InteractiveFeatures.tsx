import React, { useState } from 'react';
import { 
  Cpu, 
  Brain, 
  Target, 
  Database, 
  Network, 
  Zap,
  Phone,
  Mail,
  Calendar,
  MessageSquare,
  BarChart3,
  Shield,
  Globe,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const InteractiveFeatures = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: 0,
      title: "AI-Powered Lead Discovery",
      subtitle: "Intelligent Product Analysis",
      description: "Advanced neural networks analyze your product description and automatically identify target markets, personas, and ideal customer profiles with 95% accuracy.",
      icon: <Brain className="h-8 w-8" />,
      color: "from-blue-500 to-blue-700",
      capabilities: [
        "Natural Language Processing for product understanding",
        "Semantic analysis for market positioning",
        "Automated persona generation",
        "Real-time market intelligence"
      ],
      metrics: {
        accuracy: "95%",
        speed: "2 seconds",
        coverage: "50M+ records"
      }
    },
    {
      id: 1,
      title: "Real-Time Data Enrichment",
      subtitle: "Comprehensive Contact Intelligence", 
      description: "Access verified phone numbers, LinkedIn profiles, official emails, and detailed business intelligence for every lead, updated in real-time.",
      icon: <Database className="h-8 w-8" />,
      color: "from-blue-600 to-blue-800",
      capabilities: [
        "Verified contact information",
        "Social media profile linking",
        "Company intelligence data",
        "Real-time data validation"
      ],
      metrics: {
        accuracy: "98%",
        sources: "200+",
        updates: "Real-time"
      }
    },
    {
      id: 2,
      title: "Multi-Channel Automation",
      subtitle: "Intelligent Outreach Engine",
      description: "Automated email sequences, WhatsApp messaging, meeting scheduling, and personalized outreach campaigns powered by AI template generation.",
      icon: <Network className="h-8 w-8" />,
      color: "from-blue-700 to-blue-900",
      capabilities: [
        "AI email template generation",
        "WhatsApp business integration",
        "Dynamic calendar scheduling",
        "Personalized message sequences"
      ],
      metrics: {
        conversion: "4x higher",
        channels: "6+ platforms",
        automation: "100%"
      }
    },
    {
      id: 3,
      title: "Advanced Lead Scoring",
      subtitle: "Predictive Analytics Engine",
      description: "Sophisticated algorithms analyze company fit, purchase intent, and conversion probability with detailed explanations for every score.",
      icon: <Target className="h-8 w-8" />,
      color: "from-blue-800 to-indigo-900",
      capabilities: [
        "AI-powered scoring algorithms",
        "Detailed fit analysis explanations",
        "Purchase intent prediction",
        "Conversion probability metrics"
      ],
      metrics: {
        precision: "96%",
        factors: "50+ signals",
        predictions: "Real-time"
      }
    }
  ];

  const integrations = [
    { name: "Gmail", icon: <Mail className="h-5 w-5" />, status: "Connected" },
    { name: "Google Calendar", icon: <Calendar className="h-5 w-5" />, status: "Active" },
    { name: "LinkedIn", icon: <Network className="h-5 w-5" />, status: "Synced" },
    { name: "WhatsApp Business", icon: <MessageSquare className="h-5 w-5" />, status: "Live" },
    { name: "CRM Systems", icon: <Database className="h-5 w-5" />, status: "Integrated" },
    { name: "Phone Systems", icon: <Phone className="h-5 w-5" />, status: "Connected" }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <Badge className="mb-6 bg-primary/10 text-primary border-primary/30 px-6 py-3 text-base">
          <Cpu className="h-5 w-5 mr-2" />
          Advanced AI Capabilities
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Enterprise-Grade Marketing Intelligence
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Comprehensive AI platform that handles every aspect of your marketing pipeline 
          with unprecedented accuracy and automation.
        </p>
      </div>

      {/* Interactive Feature Showcase */}
      <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
        {/* Feature Selection */}
        <div className="space-y-4">
          {features.map((feature, index) => (
            <Card 
              key={feature.id}
              className={`cursor-pointer transition-all duration-500 ${
                activeFeature === index 
                  ? 'luxury-card border-primary/40 shadow-luxury' 
                  : 'glass-card hover:border-primary/20'
              }`}
              onClick={() => setActiveFeature(index)}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-elevated ${
                    activeFeature === index ? 'scale-110' : ''
                  } transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-primary text-sm font-medium mb-2">
                      {feature.subtitle}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  {activeFeature === index && (
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Active Feature Details */}
        <div className="sticky top-8">
          <Card className="glow-card">
            <CardContent className="p-8">
              <div className="mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${features[activeFeature].color} flex items-center justify-center text-white mb-4 shadow-luxury animate-pulse-glow`}>
                  {features[activeFeature].icon}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {features[activeFeature].title}
                </h3>
                <p className="text-primary font-semibold mb-4">
                  {features[activeFeature].subtitle}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {features[activeFeature].description}
                </p>
              </div>

              {/* Capabilities */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-foreground mb-4">Key Capabilities</h4>
                <div className="space-y-3">
                  {features[activeFeature].capabilities.map((capability, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-foreground text-sm">{capability}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 p-6 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl border border-primary/20">
                {Object.entries(features[activeFeature].metrics).map(([key, value], idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-lg font-bold text-primary">{value}</div>
                    <div className="text-xs text-muted-foreground capitalize">{key}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Integration Ecosystem */}
      <div className="mb-20">
        <Card className="luxury-card">
          <CardContent className="p-12">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-secondary/10 text-secondary-foreground">
                <Globe className="h-4 w-4 mr-2" />
                Universal Integration Ecosystem
              </Badge>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Connect Your Entire Tech Stack
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Seamlessly integrate with 50+ platforms for complete workflow automation 
                and data synchronization across all your tools.
              </p>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
              {integrations.map((integration, index) => (
                <div 
                  key={index}
                  className="tech-border p-6 bg-gradient-to-br from-background to-primary/5 rounded-2xl text-center group hover:scale-105 transition-all duration-300"
                >
                  <div className="p-3 bg-primary/10 text-primary rounded-xl mb-3 group-hover:scale-110 transition-transform mx-auto w-fit">
                    {integration.icon}
                  </div>
                  <h4 className="font-semibold text-foreground text-sm mb-2">
                    {integration.name}
                  </h4>
                  <Badge className="bg-primary/10 text-primary text-xs">
                    {integration.status}
                  </Badge>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Button className="btn-luxury">
                View All Integrations
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { 
            metric: "95%", 
            label: "AI Accuracy", 
            icon: <Brain className="h-6 w-6" />,
            description: "Industry-leading precision in lead scoring and data enrichment"
          },
          { 
            metric: "2 Sec", 
            label: "Processing Speed", 
            icon: <Zap className="h-6 w-6" />,
            description: "Lightning-fast AI analysis and lead generation"
          },
          { 
            metric: "50M+", 
            label: "Database Records", 
            icon: <Database className="h-6 w-6" />,
            description: "Comprehensive global contact and company database"
          },
          { 
            metric: "24/7", 
            label: "AI Monitoring", 
            icon: <Shield className="h-6 w-6" />,
            description: "Continuous data updates and system optimization"
          }
        ].map((item, index) => (
          <Card key={index} className="interactive-card glass-card">
            <CardContent className="p-6 text-center">
              <div className="p-4 bg-primary/10 text-primary rounded-xl mb-4 mx-auto w-fit">
                {item.icon}
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{item.metric}</div>
              <div className="font-semibold text-foreground mb-2">{item.label}</div>
              <div className="text-xs text-muted-foreground">{item.description}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default InteractiveFeatures;