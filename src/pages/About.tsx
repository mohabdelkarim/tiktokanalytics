import Navigation from "@/components/Navigation";
import { Card3D } from "@/components/ui/3d-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  Target, 
  Award, 
  Linkedin, 
  Twitter, 
  Globe,
  BarChart3,
  Zap,
  Heart
} from "lucide-react";

const About = () => {
  const stats = [
    { number: "10M+", label: "Videos Analyzed", icon: BarChart3 },
    { number: "50K+", label: "Active Users", icon: Users },
    { number: "99.9%", label: "Uptime", icon: Zap },
    { number: "24/7", label: "Support", icon: Heart }
  ];

  const team = [
    {
      name: "Alex Chen",
      role: "CEO & Co-Founder",
      bio: "Former TikTok data scientist with 8+ years in social media analytics. Led teams at Meta and ByteDance.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      socials: [
        { platform: "LinkedIn", icon: Linkedin, url: "#" },
        { platform: "Twitter", icon: Twitter, url: "#" }
      ]
    },
    {
      name: "Sarah Johnson",
      role: "CTO & Co-Founder", 
      bio: "AI/ML expert with PhD from Stanford. Previously built recommendation systems at YouTube and Instagram.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b789?w=400&h=400&fit=crop&crop=face",
      socials: [
        { platform: "LinkedIn", icon: Linkedin, url: "#" },
        { platform: "Twitter", icon: Twitter, url: "#" }
      ]
    },
    {
      name: "Marcus Rodriguez",
      role: "Head of Product",
      bio: "Product leader with 10+ years building SaaS platforms. Former VP of Product at Hootsuite and Buffer.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      socials: [
        { platform: "LinkedIn", icon: Linkedin, url: "#" },
        { platform: "Twitter", icon: Twitter, url: "#" }
      ]
    }
  ];

  const values = [
    {
      icon: Target,
      title: "Data-Driven Insights",
      description: "We believe in the power of data to transform content strategy and drive real business results."
    },
    {
      icon: Users,
      title: "Creator-First Approach",
      description: "Every feature we build is designed to empower creators and marketers to achieve their goals."
    },
    {
      icon: TrendingUp,
      title: "Innovation & Excellence",
      description: "We're constantly pushing the boundaries of what's possible with AI and machine learning."
    },
    {
      icon: Award,
      title: "Transparency & Trust",
      description: "We provide clear, actionable insights with full transparency in our methodology and data sources."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 gradient-glow opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold gradient-primary bg-clip-text text-transparent mb-6 animate-slide-up">
              About TikTok Analytics
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
              We're on a mission to democratize social media analytics and help creators, 
              marketers, and businesses understand what makes content go viral.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <Card3D key={index}>
                <div className="bg-card rounded-xl border border-border p-6 text-center video-card">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/20 text-primary rounded-lg mb-4 glow-primary">
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-up">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  In an era where content is king, understanding what resonates with audiences is crucial. 
                  We founded TikTok Analytics to bridge the gap between content creation and data science, 
                  providing creators and marketers with the insights they need to succeed.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Our AI-powered platform analyzes millions of TikTok videos to identify trends, 
                  predict viral content, and provide actionable insights that help our users 
                  create content that truly connects with their audience.
                </p>
                <Button className="gradient-primary btn-glow">
                  Learn More About Our Technology
                </Button>
              </div>
              <div className="animate-float">
                <Card3D>
                  <div className="bg-gradient-accent rounded-xl p-8 border border-border">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-card rounded-lg p-4 text-center">
                        <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="text-2xl font-bold text-primary">AI-Powered</div>
                        <div className="text-sm text-muted-foreground">Analytics</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 text-center">
                        <BarChart3 className="h-8 w-8 text-secondary mx-auto mb-2" />
                        <div className="text-2xl font-bold text-secondary">Real-Time</div>
                        <div className="text-sm text-muted-foreground">Insights</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 text-center">
                        <Users className="h-8 w-8 text-accent mx-auto mb-2" />
                        <div className="text-2xl font-bold text-accent">Creator</div>
                        <div className="text-sm text-muted-foreground">Focused</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 text-center">
                        <Globe className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="text-2xl font-bold text-primary">Global</div>
                        <div className="text-sm text-muted-foreground">Platform</div>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-glow opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do and shape how we build products that make a difference.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value, index) => (
              <Card3D key={index}>
                <div className="bg-card rounded-xl border border-border p-8 h-full video-card">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 text-primary rounded-xl mb-6 glow-primary">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're a team of passionate technologists, data scientists, and product experts 
              dedicated to revolutionizing social media analytics.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <Card3D key={index}>
                <div className="bg-card rounded-xl border border-border overflow-hidden video-card">
                  <div className="aspect-square relative overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                    <Badge className="mb-4 bg-primary/20 text-primary border-primary/50">
                      {member.role}
                    </Badge>
                    <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                      {member.bio}
                    </p>
                    <div className="flex space-x-3">
                      {member.socials.map((social) => (
                        <Button 
                          key={social.platform}
                          variant="outline" 
                          size="sm" 
                          className="btn-glow"
                        >
                          <social.icon className="h-4 w-4" />
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-accent rounded-xl p-8 md:p-12 border border-border">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Content Strategy?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of creators and marketers who are already using our platform 
                to understand trends and create viral content.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="gradient-primary btn-glow">
                  Start Free Trial
                </Button>
                <Button size="lg" variant="outline" className="btn-glow">
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;