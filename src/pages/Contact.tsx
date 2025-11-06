import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card3D } from "@/components/ui/3d-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Twitter, 
  Linkedin, 
  Github,
  MessageCircle,
  Clock,
  Globe
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (integrate with backend or email service here)
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Get in touch via email",
      contact: "hello@tiktokanalytics.com",
      link: "mailto:hello@tiktokanalytics.com"
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak with our team",
      contact: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    }
  ];

  const socialLinks = [
    { name: "Twitter", icon: Twitter, url: "#", color: "text-blue-400" },
    { name: "LinkedIn", icon: Linkedin, url: "#", color: "text-blue-600" },
    { name: "GitHub", icon: Github, url: "#", color: "text-gray-400" }
  ];

  const supportOptions = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      availability: "Available 24/7",
      action: "Start Chat"
    },
    {
      icon: Clock,
      title: "Schedule Call",
      description: "Book a one-on-one session",
      availability: "Business hours",
      action: "Book Now"
    },
    {
      icon: Globe,
      title: "Help Center",
      description: "Browse our documentation",
      availability: "Self-service",
      action: "Visit Center"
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
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
              Have questions about TikTok Analytics? We're here to help. 
              Reach out to our team and we'll get back to you within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="animate-slide-up">
                <Card3D>
                  <div className="bg-card rounded-xl border border-border p-8">
                    <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Your name"
                            required
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="your@email.com"
                            required
                            className="mt-2"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="company">Company</Label>
                          <Input
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="Your company"
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="subject">Subject *</Label>
                          <Input
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            placeholder="How can we help?"
                            required
                            className="mt-2"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Tell us more about your needs..."
                          rows={6}
                          required
                          className="mt-2"
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full gradient-primary btn-glow"
                        size="lg"
                      >
                        <Send className="h-5 w-5 mr-2" />
                        Send Message
                      </Button>
                    </form>
                  </div>
                </Card3D>
              </div>

              {/* Contact Information */}
              <div className="space-y-6 animate-fade-in">
                {/* Contact Details */}
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <Card3D key={index}>
                      <div className="bg-card rounded-xl border border-border p-6 video-card">
                        <div className="flex items-start space-x-4">
                          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/20 rounded-lg glow-primary shrink-0">
                            <info.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-2">{info.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{info.description}</p>
                            <a 
                              href={info.link}
                              className="text-primary hover:text-primary-glow transition-colors"
                            >
                              {info.contact}
                            </a>
                          </div>
                        </div>
                      </div>
                    </Card3D>
                  ))}
                </div>

                {/* Social Links */}
                <Card3D>
                  <div className="bg-card rounded-xl border border-border p-6">
                    <h3 className="font-semibold mb-4">Follow Us</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Stay updated with the latest features and industry insights
                    </p>
                    <div className="flex space-x-3">
                      {socialLinks.map((social) => (
                        <Button 
                          key={social.name}
                          variant="outline" 
                          size="sm" 
                          className="btn-glow"
                        >
                          <social.icon className={`h-4 w-4 ${social.color}`} />
                        </Button>
                      ))}
                    </div>
                  </div>
                </Card3D>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card3D>
              <div className="bg-gradient-accent rounded-xl p-8 md:p-12 border border-border text-center">
                <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Get the latest TikTok trends, analytics insights, and product updates delivered 
                  straight to your inbox. No spam, just valuable content.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                  <Input 
                    placeholder="Enter your email" 
                    className="flex-1 h-12"
                  />
                  <Button className="gradient-primary btn-glow h-12 px-8">
                    Subscribe
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Join 10,000+ marketers and creators already subscribed
                </p>
              </div>
            </Card3D>
          </div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card3D>
                <div className="bg-card rounded-xl border border-border p-6 video-card">
                  <h3 className="font-semibold mb-2">Getting Started</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Learn how to set up your account and start analyzing videos
                  </p>
                  <Button variant="outline" size="sm" className="btn-glow">
                    View Guide
                  </Button>
                </div>
              </Card3D>
              <Card3D>
                <div className="bg-card rounded-xl border border-border p-6 video-card">
                  <h3 className="font-semibold mb-2">Pricing & Plans</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Find answers about our pricing, features, and billing
                  </p>
                  <Button variant="outline" size="sm" className="btn-glow">
                    View Pricing
                  </Button>
                </div>
              </Card3D>
              <Card3D>
                <div className="bg-card rounded-xl border border-border p-6 video-card">
                  <h3 className="font-semibold mb-2">API & Integrations</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Technical documentation and integration guides
                  </p>
                  <Button variant="outline" size="sm" className="btn-glow">
                    View Docs
                  </Button>
                </div>
              </Card3D>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;