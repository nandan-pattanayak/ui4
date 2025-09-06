import React, { useState } from 'react';
import { 
  Mail, 
  Calendar, 
  MessageSquare, 
  Database, 
  Phone, 
  Users,
  Slack,
  Chrome,
  Smartphone,
  Link2,
  CheckCircle,
  Clock,
  Zap,
  Settings,
  ArrowRight,
  Star,
  Shield,
  Globe,
  Webhook,
  Code,
  BarChart3
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const IntegrationsShowcase = () => {
  const [activeCategory, setActiveCategory] = useState('communication');

  const integrationCategories = [
    {
      id: 'communication',
      name: 'Communication',
      icon: <MessageSquare className="h-5 w-5" />,
      count: 12
    },
    {
      id: 'crm',
      name: 'CRM & Sales',
      icon: <Database className="h-5 w-5" />,
      count: 8
    },
    {
      id: 'productivity',
      name: 'Productivity',
      icon: <Calendar className="h-5 w-5" />,
      count: 10
    },
    {
      id: 'analytics',
      name: 'Analytics',
      icon: <BarChart3 className="h-5 w-5" />,
      count: 6
    }
  ];

  const integrations = {
    communication: [
      {
        name: 'Gmail',
        description: 'Send personalized emails and track responses',
        icon: <Mail className="h-6 w-6" />,
        status: 'verified',
        setupTime: '2 min',
        features: ['Email automation', 'Response tracking', 'Template sync', 'Analytics'],
        usage: '10M+ emails sent monthly'
      },
      {
        name: 'WhatsApp Business',
        description: 'Direct messaging for immediate engagement',
        icon: <MessageSquare className="h-6 w-6" />,
        status: 'verified',
        setupTime: '3 min',
        features: ['Bulk messaging', 'Media sharing', 'Status tracking', 'Automation'],
        usage: '5M+ messages delivered'
      },
      {
        name: 'Slack',
        description: 'Team notifications and lead alerts',
        icon: <Slack className="h-6 w-6" />,
        status: 'verified',
        setupTime: '1 min',
        features: ['Real-time alerts', 'Team collaboration', 'Custom notifications', 'Bot integration'],
        usage: '50K+ teams connected'
      },
      {
        name: 'Microsoft Teams',
        description: 'Enterprise communication integration',
        icon: <Users className="h-6 w-6" />,
        status: 'verified',
        setupTime: '2 min',
        features: ['Meeting scheduling', 'Team updates', 'Lead sharing', 'Compliance'],
        usage: 'Enterprise ready'
      }
    ],
    crm: [
      {
        name: 'Salesforce',
        description: 'Seamless CRM data synchronization',
        icon: <Database className="h-6 w-6" />,
        status: 'verified',
        setupTime: '5 min',
        features: ['Bi-directional sync', 'Custom fields', 'Lead scoring', 'Pipeline tracking'],
        usage: '100K+ leads synced daily'
      },
      {
        name: 'HubSpot',
        description: 'All-in-one marketing automation',
        icon: <Settings className="h-6 w-6" />,
        status: 'verified',
        setupTime: '3 min',
        features: ['Contact management', 'Deal tracking', 'Email sequences', 'Reporting'],
        usage: '50K+ contacts managed'
      },
      {
        name: 'Pipedrive',
        description: 'Simple and effective sales pipeline',
        icon: <BarChart3 className="h-6 w-6" />,
        status: 'verified',
        setupTime: '4 min',
        features: ['Visual pipeline', 'Activity tracking', 'Goal setting', 'Mobile sync'],
        usage: 'Growing fast'
      },
      {
        name: 'Zoho CRM',
        description: 'Comprehensive business management',
        icon: <Globe className="h-6 w-6" />,
        status: 'verified',
        setupTime: '4 min',
        features: ['Workflow automation', 'Lead qualification', 'Territory management', 'AI insights'],
        usage: 'Multi-region support'
      }
    ],
    productivity: [
      {
        name: 'Google Calendar',
        description: 'Automated meeting scheduling',
        icon: <Calendar className="h-6 w-6" />,
        status: 'verified',
        setupTime: '1 min',
        features: ['Smart scheduling', 'Time zone detection', 'Meeting reminders', 'Calendar sync'],
        usage: '1M+ meetings scheduled'
      },
      {
        name: 'Calendly',
        description: 'Professional appointment booking',
        icon: <Clock className="h-6 w-6" />,
        status: 'verified',
        setupTime: '2 min',
        features: ['Booking pages', 'Availability sync', 'Payment integration', 'Team scheduling'],
        usage: 'Professional scheduling'
      },
      {
        name: 'Notion',
        description: 'Knowledge management and documentation',
        icon: <Code className="h-6 w-6" />,
        status: 'verified',
        setupTime: '3 min',
        features: ['Lead documentation', 'Team wikis', 'Project tracking', 'Template sharing'],
        usage: 'Organized workflows'
      },
      {
        name: 'Zapier',
        description: 'Connect 5000+ apps with automation',
        icon: <Link2 className="h-6 w-6" />,
        status: 'verified',
        setupTime: '5 min',
        features: ['Multi-step workflows', 'Conditional logic', 'Data transformation', 'Error handling'],
        usage: 'Unlimited possibilities'
      }
    ],
    analytics: [
      {
        name: 'Google Analytics',
        description: 'Website and campaign performance',
        icon: <BarChart3 className="h-6 w-6" />,
        status: 'verified',
        setupTime: '3 min',
        features: ['Conversion tracking', 'Audience insights', 'Goal measurement', 'Attribution'],
        usage: 'Deep insights'
      },
      {
        name: 'Mixpanel',
        description: 'Product analytics and user behavior',
        icon: <Zap className="h-6 w-6" />,
        status: 'verified',
        setupTime: '4 min',
        features: ['Event tracking', 'Funnel analysis', 'Cohort studies', 'A/B testing'],
        usage: 'Behavioral insights'
      },
      {
        name: 'Amplitude',
        description: 'Advanced product intelligence',
        icon: <Star className="h-6 w-6" />,
        status: 'verified',
        setupTime: '4 min',
        features: ['User journeys', 'Retention analysis', 'Segmentation', 'Predictions'],
        usage: 'AI-powered analytics'
      }
    ]
  };

  const activeIntegrations = integrations[activeCategory];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="status-badge mb-6">
          <Link2 className="h-4 w-4" />
          50+ Native Integrations
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Connect Your Entire Tech Stack
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Seamlessly integrate MarkAssist with your existing tools and workflows. 
          Set up takes minutes, and data flows automatically between platforms.
        </p>
      </div>

      {/* Integration Categories */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {integrationCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
              activeCategory === category.id
                ? 'bg-primary text-primary-foreground shadow-lg'
                : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
            }`}
          >
            {category.icon}
            <span>{category.name}</span>
            <Badge 
              className={`text-xs ${
                activeCategory === category.id 
                  ? 'bg-primary-foreground text-primary' 
                  : 'bg-background text-muted-foreground'
              }`}
            >
              {category.count}
            </Badge>
          </button>
        ))}
      </div>

      {/* Integration Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        {activeIntegrations.map((integration, index) => (
          <Card key={index} className="integration-card group">
            <CardContent className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                    {integration.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {integration.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {integration.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-secondary" />
                  <span className="text-xs font-medium text-secondary">Verified</span>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-foreground">Setup Time</span>
                  <span className="text-sm text-primary font-semibold">{integration.setupTime}</span>
                </div>
                <div className="mb-4">
                  <span className="text-sm font-medium text-foreground mb-2 block">Key Features</span>
                  <div className="grid grid-cols-2 gap-2">
                    {integration.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                        <span className="text-xs text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground italic">
                  {integration.usage}
                </div>
              </div>

              <Button 
                className="w-full btn-outline group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary"
              >
                Connect {integration.name}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Integration Benefits */}
      <Card className="premium-card">
        <CardContent className="p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Why Our Integrations Matter
              </h3>
              <div className="space-y-6">
                {[
                  {
                    icon: <Zap className="h-5 w-5" />,
                    title: "Instant Setup",
                    description: "Most integrations take under 5 minutes to configure with our guided setup"
                  },
                  {
                    icon: <Shield className="h-5 w-5" />,
                    title: "Enterprise Security",
                    description: "All connections use OAuth 2.0 and are SOC 2 compliant for data protection"
                  },
                  {
                    icon: <Database className="h-5 w-5" />,
                    title: "Real-time Sync",
                    description: "Bidirectional data flow ensures your tools stay updated automatically"
                  },
                  {
                    icon: <Settings className="h-5 w-5" />,
                    title: "Custom Workflows",
                    description: "Build sophisticated automation rules tailored to your business processes"
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg flex-shrink-0">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">{benefit.title}</h4>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {['API', 'Webhooks', 'SDK', 'Custom'].map((tech, index) => (
                  <div key={index} className="integration-card animate-bounce-slow" style={{animationDelay: `${index * 0.2}s`}}>
                    <div className="p-6 text-center">
                      <Code className="h-8 w-8 mx-auto mb-3 text-primary" />
                      <h4 className="font-semibold text-foreground mb-2">{tech}</h4>
                      <p className="text-xs text-muted-foreground">
                        {tech === 'API' && 'RESTful APIs'}
                        {tech === 'Webhooks' && 'Real-time events'}
                        {tech === 'SDK' && 'Developer tools'}
                        {tech === 'Custom' && 'Tailored solutions'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA Section */}
      <div className="text-center mt-16">
        <h3 className="text-2xl font-bold text-foreground mb-4">
          Don't see your integration?
        </h3>
        <p className="text-muted-foreground mb-6">
          We're constantly adding new integrations. Request yours and we'll prioritize it.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="btn-primary">
            Request Integration
          </Button>
          <Button className="btn-outline">
            View API Docs
            <Webhook className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default IntegrationsShowcase;