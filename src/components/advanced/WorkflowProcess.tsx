import React, { useState } from 'react';
import { 
  FileText, 
  Brain, 
  Search, 
  Target, 
  Database, 
  MessageSquare,
  CheckCircle,
  ArrowRight,
  Zap,
  Clock,
  Users,
  TrendingUp,
  Phone,
  Mail,
  Calendar,
  Link2
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const WorkflowProcess = () => {
  const [activeStep, setActiveStep] = useState(0);

  const workflowSteps = [
    {
      id: 1,
      title: "Product Input & Analysis",
      description: "AI processes your product description using advanced NLP",
      icon: <FileText className="h-6 w-6" />,
      details: {
        input: "B2B SaaS tool for project management with team collaboration",
        processing: [
          "Natural Language Processing",
          "Semantic keyword extraction",
          "Industry classification",
          "Feature mapping"
        ],
        output: "Structured product profile with market context"
      },
      metrics: { time: "0.3s", accuracy: "99%" }
    },
    {
      id: 2,
      title: "AI Persona Mapping",
      description: "Neural networks identify target personas and decision-makers",
      icon: <Brain className="h-6 w-6" />,
      details: {
        input: "Structured product profile",
        processing: [
          "Persona identification algorithms",
          "Job role mapping",
          "Decision-maker hierarchy",
          "Pain point analysis"
        ],
        output: "Target personas: CTOs, Project Managers, Team Leads"
      },
      metrics: { time: "0.5s", accuracy: "96%" }
    },
    {
      id: 3,
      title: "Database Query & Discovery",
      description: "Real-time search across 50M+ contacts and companies",
      icon: <Search className="h-6 w-6" />,
      details: {
        input: "Target personas + industry filters",
        processing: [
          "Multi-dimensional database query",
          "Company size filtering",
          "Geographic targeting",
          "Technology stack matching"
        ],
        output: "1,247 matching companies identified"
      },
      metrics: { time: "0.8s", matches: "1,247" }
    },
    {
      id: 4,
      title: "Lead Scoring & Qualification",
      description: "Advanced AI scores leads with detailed fit analysis",
      icon: <Target className="h-6 w-6" />,
      details: {
        input: "Company matches + contact data",
        processing: [
          "Multi-factor scoring algorithm",
          "Purchase intent analysis",
          "Budget qualification",
          "Timeline assessment"
        ],
        output: "Qualified leads with 94% average fit score"
      },
      metrics: { time: "0.3s", qualified: "423" }
    },
    {
      id: 5,
      title: "Contact Enrichment",
      description: "Comprehensive data enrichment with verified contact info",
      icon: <Database className="h-6 w-6" />,
      details: {
        input: "Qualified lead list",
        processing: [
          "Multi-source data verification",
          "LinkedIn profile matching",
          "Email validation",
          "Phone number verification"
        ],
        output: "Complete contact profiles with 95% accuracy"
      },
      metrics: { time: "0.1s", verified: "95%" }
    },
    {
      id: 6,
      title: "Automated Outreach",
      description: "Multi-channel engagement with personalized messaging",
      icon: <MessageSquare className="h-6 w-6" />,
      details: {
        input: "Enriched contact data",
        processing: [
          "Personalized email generation",
          "LinkedIn message crafting",
          "Follow-up sequence creation",
          "Meeting scheduling"
        ],
        output: "Multi-channel campaign launched"
      },
      metrics: { time: "Instant", channels: "4" }
    }
  ];

  const totalProcessingTime = "2.0s";
  const totalLeads = "423";

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="status-badge mb-6">
          <Zap className="h-4 w-4" />
          Live AI Workflow
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Watch MarkAssist Transform Your Product Description
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Experience our 6-stage AI workflow that converts simple product descriptions 
          into qualified leads with verified contact data in under 2 seconds.
        </p>
      </div>

      {/* Interactive Workflow */}
      <div className="grid lg:grid-cols-3 gap-8 mb-20">
        {/* Step Selection */}
        <div className="lg:col-span-1">
          <div className="space-y-4">
            {workflowSteps.map((step, index) => (
              <div
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`workflow-step cursor-pointer group ${
                  activeStep === index ? 'border-primary bg-primary/5' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${
                    activeStep === index 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground'
                  } transition-colors duration-200`}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                  {activeStep === index && (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Step Details */}
        <div className="lg:col-span-2">
          <Card className="premium-card h-full">
            <CardContent className="p-8">
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-4 bg-primary text-primary-foreground rounded-xl">
                    {workflowSteps[activeStep].icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      Step {workflowSteps[activeStep].id}: {workflowSteps[activeStep].title}
                    </h3>
                    <p className="text-muted-foreground">
                      {workflowSteps[activeStep].description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Input</h4>
                <div className="code-terminal">
                  <div className="text-emerald-400">$ markassist process</div>
                  <div className="text-slate-300 mt-2">
                    "{workflowSteps[activeStep].details.input}"
                  </div>
                </div>
              </div>

              {/* Processing Steps */}
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">AI Processing</h4>
                <div className="space-y-2">
                  {workflowSteps[activeStep].details.processing.map((process, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-ring"></div>
                      <span className="text-sm text-muted-foreground">{process}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Output */}
              <div className="mb-6">
                <h4 className="font-semibold text-foreground mb-3">Output</h4>
                <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-secondary" />
                    <span className="font-medium text-foreground">Success</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {workflowSteps[activeStep].details.output}
                  </p>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(workflowSteps[activeStep].metrics).map(([key, value]) => (
                  <div key={key} className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-primary">{value}</div>
                    <div className="text-sm text-muted-foreground capitalize">{key}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Process Summary */}
      <Card className="gradient-card text-white">
        <CardContent className="p-12 text-center">
          <h3 className="text-3xl font-bold mb-6">Complete Process Summary</h3>
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Clock className="h-8 w-8 mx-auto mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-2">{totalProcessingTime}</div>
              <div className="text-sm opacity-90">Total Time</div>
            </div>
            <div>
              <Users className="h-8 w-8 mx-auto mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-2">{totalLeads}</div>
              <div className="text-sm opacity-90">Qualified Leads</div>
            </div>
            <div>
              <TrendingUp className="h-8 w-8 mx-auto mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-2">95%</div>
              <div className="text-sm opacity-90">Accuracy Rate</div>
            </div>
            <div>
              <Database className="h-8 w-8 mx-auto mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-2">50M+</div>
              <div className="text-sm opacity-90">Database Size</div>
            </div>
          </div>
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4"
          >
            Try This Workflow Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default WorkflowProcess;