import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, TrendingUp, Instagram, Play } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <TrendingUp className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">TikTok Analytics</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Unlock the power of TikTok analytics with AI-driven insights.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-4">
              <ul className="space-y-2">
                <li><Link to="/" className="text-sm text-muted-foreground hover:text-primary">Home</Link></li>
                <li><Link to="/videos" className="text-sm text-muted-foreground hover:text-primary">Videos</Link></li>
                <li><Link to="/pricing" className="text-sm text-muted-foreground hover:text-primary">Pricing</Link></li>
              </ul>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-sm text-muted-foreground hover:text-primary">About</Link></li>
                <li><Link to="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
              </ul>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary"><TrendingUp className="h-6 w-6" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-6 w-6" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><Play className="h-6 w-6" /></a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get the latest trends and insights delivered to your inbox.
            </p>
            <div className="flex">
              <Input placeholder="Enter your email" className="rounded-r-none" />
              <Button className="rounded-l-none gradient-primary h-10">
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© 2025 TikTok Analytics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
