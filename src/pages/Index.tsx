import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Card3D } from "@/components/ui/3d-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  TrendingUp, 
  BarChart3, 
  Zap, 
  Users, 
  Eye, 
  Heart, 
  Share,
  ArrowRight,
  Star,
  CheckCircle,
  Globe,
  Shield,
  Clock,
  MessageSquare,
  Percent
} from "lucide-react";

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      
      heroRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    {
      icon: TrendingUp,
      title: "Real-Time Trending Analysis",
      description: "Discover what's trending right now with AI-powered insights and predictive analytics"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics Dashboard",
      description: "Deep dive into video performance metrics, engagement rates, and audience demographics"
    },
    {
      icon: Zap,
      title: "AI-Powered Insights",
      description: "Get intelligent recommendations and content strategies based on trending patterns"
    },
    {
      icon: Users,
      title: "Competitor Analysis",
      description: "Track and analyze your competitors' content performance and strategies"
    }
  ];

  const stats = [
    { number: "10M+", label: "Videos Analyzed Daily", icon: Play },
    { number: "50K+", label: "Active Users", icon: Users },
    { number: "99.9%", label: "Accuracy Rate", icon: CheckCircle },
    { number: "24/7", label: "Real-Time Monitoring", icon: Clock }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Content Creator",
      company: "@sarahcreates",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b789?w=100&h=100&fit=crop&crop=face",
      content: "TikTok Analytics helped me understand my audience better and increase my engagement by 300%!",
      rating: 5
    },
    {
      name: "Marcus Johnson",
      role: "Marketing Director",
      company: "BrandCorp",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      content: "The AI insights are incredible. We've tripled our viral content rate since using this platform.",
      rating: 5
    },
    {
      name: "Lisa Rodriguez",
      role: "Social Media Manager",
      company: "TechStartup",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      content: "Game-changer for our social media strategy. The trending predictions are spot-on.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-glow opacity-30 rounded-full blur-3xl"></div>
        </div>

        {/* Floating 3D Elements */}
        <div ref={heroRef} className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 animate-float">
            <div className="w-16 h-16 bg-gradient-primary rounded-xl glow-primary transform rotate-12"></div>
          </div>
          <div className="absolute top-32 right-32 animate-float" style={{ animationDelay: '-1s' }}>
            <div className="w-12 h-12 bg-gradient-secondary rounded-full glow-primary transform -rotate-12"></div>
          </div>
          <div className="absolute bottom-40 left-40 animate-float" style={{ animationDelay: '-3s' }}>
            <div className="w-20 h-20 bg-gradient-accent rounded-lg glow-primary transform rotate-45"></div>
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <Badge className="mb-6 bg-primary/20 text-primary border-primary/50 animate-glow-pulse">
              <Star className="h-4 w-4 mr-2" />
              #1 TikTok Analytics Platform
            </Badge>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 animate-slide-up">
              <span className="gradient-primary bg-clip-text text-transparent text-neon">
                Discover What's
              </span>
              <br />
              <span className="gradient-secondary bg-clip-text text-transparent text-neon">
                Trending on TikTok
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-in">
              Unlock the power of TikTok analytics with AI-driven insights, 
              real-time trending data, and predictive content strategies that drive results.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-scale-in">
              <Button size="lg" className="gradient-primary btn-glow text-lg px-8 py-4">
                <Play className="h-6 w-6 mr-3" />
                View Trending Videos
              </Button>
              <Button size="lg" variant="outline" className="btn-glow text-lg px-8 py-4">
                <BarChart3 className="h-6 w-6 mr-3" />
                See Analytics Demo
              </Button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in">
              {stats.map((stat, index) => (
                <Card3D key={index}>
                  <div className="bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 p-6 text-center video-card">
                    <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                    <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </Card3D>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-card"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 animate-slide-up">
              <span className="gradient-primary bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
              Everything you need to understand TikTok trends and create viral content
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card3D key={index}>
                <div className="bg-card rounded-xl border border-border p-8 h-full video-card">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-xl mb-6 glow-primary">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-glow opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-up">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  See TikTok Analytics in Action
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Get real-time insights into trending videos, engagement metrics, 
                  and audience behavior with our intuitive dashboard.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>Real-time trending video discovery</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>AI-powered content analysis</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>Predictive engagement insights</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span>Competitor performance tracking</span>
                  </div>
                </div>
                <Link to="/videos">
                  <Button className="gradient-primary btn-glow">
                    Explore Videos
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
              </div>

              <div className="animate-float">
                <Card3D>
                  <div className="bg-card rounded-xl border border-border p-4 md:p-6 shadow-lg">
                    <div className="bg-gradient-accent rounded-lg p-3 md:p-4 mb-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-base md:text-lg">Trending Video #1</h4>
                        <Badge className="bg-accent/20 text-accent border-accent/50">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          98
                        </Badge>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                        {/* Video Container - Responsive sizing */}
                        <div className="aspect-[9/16] bg-muted rounded-lg relative overflow-hidden max-w-[280px] md:max-w-xs mx-auto md:mx-0">
                          <video
                            src="https://res.cloudinary.com/dbykdi4mw/video/upload/v1760040259/No_One_Expected_This_Prank_LOL_funny_funnyvideos_prank_funnytiktok_crazyprank_bushmanprank_funnybushman_bushman_bushmanpranks_fzou4p.mp4"
                            className="w-full h-full object-cover"
                            autoPlay
                            loop
                            muted
                            controls
                          ></video>
                        </div>
                        {/* Stats Container - Improved text sizing */}
                        <div className="flex flex-col justify-center space-y-4">
                          <div className="grid grid-cols-3 gap-3 md:gap-4 text-center">
                            <div>
                              <div className="flex items-center justify-center text-red-400 mb-1">
                                <Heart className="h-5 w-5 md:h-4 md:w-4 mr-1" />
                                <span className="text-base md:text-sm font-semibold">2.1M</span>
                              </div>
                              <div className="text-xs md:text-xs text-muted-foreground">Likes</div>
                            </div>
                            <div>
                              <div className="flex items-center justify-center text-blue-400 mb-1">
                                <Share className="h-5 w-5 md:h-4 md:w-4 mr-1" />
                                <span className="text-base md:text-sm font-semibold">156K</span>
                              </div>
                              <div className="text-xs md:text-xs text-muted-foreground">Shares</div>
                            </div>
                            <div>
                              <div className="flex items-center justify-center text-green-400 mb-1">
                                <Eye className="h-5 w-5 md:h-4 md:w-4 mr-1" />
                                <span className="text-base md:text-sm font-semibold">8.2M</span>
                              </div>
                              <div className="text-xs md:text-xs text-muted-foreground">Views</div>
                            </div>
                          </div>
                          <div className="text-center py-2">
                            <div className="text-3xl md:text-2xl font-bold text-primary mb-1">9.2%</div>
                            <div className="text-sm md:text-sm text-muted-foreground">Engagement Rate</div>
                          </div>
                          <div className="grid grid-cols-2 gap-3 md:gap-4 text-sm md:text-sm text-muted-foreground">
                            <div className="flex items-center">
                              <TrendingUp className="h-4 w-4 mr-2 text-primary flex-shrink-0" />
                              <span className="text-sm">Velocity: 1.2K/hr</span>
                            </div>
                            <div className="flex items-center">
                              <Percent className="h-4 w-4 mr-2 text-primary flex-shrink-0" />
                              <span className="text-sm">Like Rate: 25.6%</span>
                            </div>
                            <div className="flex items-center">
                              <Share className="h-4 w-4 mr-2 text-primary flex-shrink-0" />
                              <span className="text-sm">Share Rate: 1.9%</span>
                            </div>
                            <div className="flex items-center">
                              <MessageSquare className="h-4 w-4 mr-2 text-primary flex-shrink-0" />
                              <span className="text-sm">Comments: 12.3K</span>
                            </div>
                          </div>
                          <div className="text-center text-sm text-muted-foreground pt-2">
                            <div className="flex items-center justify-center">
                              <Users className="h-4 w-4 mr-2 text-primary" />
                              <span className="text-sm">Author: @creative_creator</span>
                            </div>
                          </div>
                          <div className="pt-2">
                            <h5 className="font-semibold text-sm mb-1 flex items-center">
                              <BarChart3 className="h-4 w-4 mr-2 text-green-400" />
                              AI Analysis
                            </h5>
                            <p className="text-sm md:text-xs text-muted-foreground leading-relaxed">
                              This video is predicted to continue trending for the next 48 hours.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Trusted by Creators Worldwide
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See what content creators and marketers are saying about TikTok Analytics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card3D key={index}>
                <div className="bg-card rounded-xl border border-border p-6 h-full video-card">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-glow opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Card3D>
              <div className="bg-gradient-accent rounded-xl p-8 md:p-12 border border-border">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Ready to Go Viral?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join thousands of creators and marketers who are already using TikTok Analytics 
                  to understand trends and create viral content.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/signup">
                    <Button size="lg" className="gradient-primary btn-glow">
                      Start Free Trial
                    </Button>
                  </Link>
                  <Link to="/pricing">
                    <Button size="lg" variant="outline" className="btn-glow">
                      View Pricing
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center justify-center space-x-6 mt-8 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 mr-2" />
                    Secure & Private
                  </div>
                  <div className="flex items-center">
                    <Globe className="h-4 w-4 mr-2" />
                    Global Coverage
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    24/7 Support
                  </div>
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
