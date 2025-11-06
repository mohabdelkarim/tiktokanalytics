import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Share,
  Eye,
  BarChart3,
  TrendingUp,
  Zap,
  BrainCircuit,
  Hash,
  User,
  X,
  MessageSquare,
} from "lucide-react";
import { Button } from "./ui/button";

// This is a placeholder. I will implement the full component in the next steps.
const mockVideos = [
    {
      id: 1,
      title: "Amazing Dance Moves",
      author: "@dancemaster_jk",
      thumbnail: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=600&fit=crop",
      videoUrl: "https://v102.tokcdn.com/416eb22278365690a36e6aefceb16835/6886bd80/7532162984584498445_original.mp4",
      likes: 125400,
      shares: 8900,
      views: 2100000,
      comments: 5400,
      music: "Original Sound - @dancemaster_jk",
      engagementRate: 8.2,
      trendingScore: 95,
      uploadDate: "2024-07-15T10:00:00Z",
      likeVelocity: 1200,
      shareVelocity: 300,
      aiAnalysis: "High-energy dance content with viral potential. Peak engagement in 18-24 age group.",
      tags: ["dance", "viral", "trending"]
    },
];

type Video = typeof mockVideos[0];

interface VideoDetailModalProps {
  video: Video | null;
  onClose: () => void;
}

const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
};

const VideoDetailModal = ({ video, onClose }: VideoDetailModalProps) => {
  if (!video) {
    return null;
  }

  const likeRate = ((video.likes / video.views) * 100).toFixed(2);
  const shareRate = ((video.shares / video.views) * 100).toFixed(2);

  return (
    <Dialog open={!!video} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl w-full max-h-[90vh] bg-card border-border rounded-xl flex flex-col">
        <DialogHeader className="p-6">
          <DialogTitle className="text-2xl font-bold gradient-primary bg-clip-text text-transparent flex items-center">
            🎬 {video.title}
          </DialogTitle>
          <div className="text-muted-foreground flex items-center pt-2">
            <User className="h-4 w-4 mr-2" />
            {video.author}
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6 pb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column: Video */}
          <div className="md:col-span-1 aspect-[9/16] bg-muted rounded-lg overflow-hidden relative">
            {video.videoUrl ? (
              <video
                src={video.videoUrl}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
              />
            ) : (
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Right Column: Analytics */}
          <div className="md:col-span-2 space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-muted/50 p-4 rounded-lg">
                <Heart className="h-6 w-6 mx-auto text-red-500 mb-2" />
                <div className="text-xl font-bold">{formatNumber(video.likes)}</div>
                <div className="text-xs text-muted-foreground">Likes</div>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <Share className="h-6 w-6 mx-auto text-blue-500 mb-2" />
                <div className="text-xl font-bold">{formatNumber(video.shares)}</div>
                <div className="text-xs text-muted-foreground">Shares</div>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <Eye className="h-6 w-6 mx-auto text-green-500 mb-2" />
                <div className="text-xl font-bold">{formatNumber(video.views)}</div>
                <div className="text-xs text-muted-foreground">Views</div>
              </div>
            </div>

            {/* Engagement & Trending */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <BarChart3 className="h-6 w-6 mx-auto text-primary mb-2" />
                    <div className="text-xl font-bold">{video.engagementRate}%</div>
                    <div className="text-xs text-muted-foreground">Engagement Rate</div>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <TrendingUp className="h-6 w-6 mx-auto text-secondary mb-2" />
                    <div className="text-xl font-bold">{video.trendingScore}</div>
                    <div className="text-xs text-muted-foreground">Trending Score</div>
                </div>
            </div>

            {/* Rates & Velocity */}
            <div className="space-y-4">
                <div className="flex items-center justify-between bg-muted/50 p-3 rounded-lg">
                    <div className="flex items-center">
                        <MessageSquare className="h-5 w-5 mr-3 text-purple-500" />
                        <span className="text-sm">Like Rate</span>
                    </div>
                    <span className="font-semibold">{likeRate}%</span>
                </div>
                <div className="flex items-center justify-between bg-muted/50 p-3 rounded-lg">
                    <div className="flex items-center">
                        <Share className="h-5 w-5 mr-3 text-blue-500" />
                        <span className="text-sm">Share Rate</span>
                    </div>
                    <span className="font-semibold">{shareRate}%</span>
                </div>
                <div className="flex items-center justify-between bg-muted/50 p-3 rounded-lg">
                    <div className="flex items-center">
                        <Zap className="h-5 w-5 mr-3 text-yellow-500" />
                        <span className="text-sm">Velocity</span>
                    </div>
                    <span className="font-semibold">{video.likeVelocity}/hr</span>
                </div>
            </div>

            {/* AI Analysis */}
            <div className="bg-gradient-accent rounded-lg p-4">
                <div className="flex items-center text-sm font-medium mb-2">
                    <BrainCircuit className="h-5 w-5 mr-2 text-accent" />
                    AI Analysis
                </div>
                <p className="text-sm text-muted-foreground">{video.aiAnalysis}</p>
            </div>

            {/* Hashtags */}
            <div className="flex flex-wrap gap-2">
                <Hash className="h-5 w-5 text-muted-foreground" />
                {video.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                    </Badge>
                ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoDetailModal;
