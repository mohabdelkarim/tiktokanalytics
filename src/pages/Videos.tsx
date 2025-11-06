import { useState } from "react";
import VideoDetailModal from "@/components/VideoDetailModal";
import Navigation from "@/components/Navigation";
import { Card3D } from "@/components/ui/3d-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Share, 
  Eye, 
  Music, 
  User, 
  TrendingUp, 
  Search, 
  Filter,
  Play,
  BarChart3,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

// Mock data for TikTok videos
const mockVideos = [
  {
    id: 1,
    title: "Amazing Dance Moves",
    author: "@dancemaster_jk",
    videoUrl: "https://res.cloudinary.com/dbykdi4mw/video/upload/v1760040259/No_One_Expected_This_Prank_LOL_funny_funnyvideos_prank_funnytiktok_crazyprank_bushmanprank_funnybushman_bushman_bushmanpranks_fzou4p.mp4",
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
  {
    id: 2,
    title: "Cooking Hack That'll Blow Your Mind",
    author: "@chef_tips_pro",
    videoUrl: "https://res.cloudinary.com/dbykdi4mw/video/upload/v1760040251/Can_you_read_people_s_eyes_crew_Aria_in_sky_reactions_stewardess_losangeles_hpyice.mov",
    likes: 89300,
    shares: 12500,
    views: 1800000,
    comments: 2300,
    music: "Chill Vibes - Kitchen Beats",
    engagementRate: 7.8,
    trendingScore: 88,
    uploadDate: "2024-07-14T15:30:00Z",
    likeVelocity: 800,
    shareVelocity: 250,
    aiAnalysis: "Educational content with high shareability. Strong performance in food/lifestyle category.",
    tags: ["cooking", "lifehack", "food"]
  },
  {
    id: 3,
    title: "Cute Puppy Compilation",
    author: "@puppy_paradise",
    videoUrl: "https://res.cloudinary.com/dbykdi4mw/video/upload/v1760040247/Building_a_tiny_dream_house_step_by_step_These_miniature_concrete_stairs_are_handmade_with_real_materials._pekkgn.mp4",
    likes: 234500,
    shares: 15600,
    views: 3200000,
    comments: 8900,
    music: "Happy Vibes - Pet Songs",
    engagementRate: 9.1,
    trendingScore: 92,
    uploadDate: "2024-07-13T12:00:00Z",
    likeVelocity: 2500,
    shareVelocity: 500,
    aiAnalysis: "Pet content with mass appeal. Consistent engagement across all demographics.",
    tags: ["pets", "cute", "animals"]
  },
  {
    id: 4,
    title: "Tech Review: Latest Gadget",
    author: "@tech_reviewer_01",
    videoUrl: "https://res.cloudinary.com/dbykdi4mw/video/upload/v1760040212/Scare_your_loved_one_with_a_toy_and_see_how_he_reacts_scared_funnyvideos_funny_prank_funnytiktok_scareprank_scarecam_fyp_foryoupage_fyp%E3%82%B7_usaus_ogzsa4.mov",
    likes: 56700,
    shares: 4200,
    views: 980000,
    comments: 1200,
    music: "Tech Beat - Electronic Mix",
    engagementRate: 6.5,
    trendingScore: 75,
    uploadDate: "2024-07-12T18:00:00Z",
    likeVelocity: 500,
    shareVelocity: 100,
    aiAnalysis: "Tech content targeting tech enthusiasts. Higher engagement from male 25-35 demographic.",
    tags: ["tech", "review", "gadgets"]
  },
  {
    id: 5,
    title: "Fashion Transformation",
    author: "@style_queen_mia",
    videoUrl: "https://res.cloudinary.com/dbykdi4mw/video/upload/v1760040110/The_trap_door_Pt._1_of_my_brothers_crazy_fun_house_house_funhouse_magic_magician_justinflom_pavuri.mov",
    likes: 167800,
    shares: 9800,
    views: 2450000,
    comments: 4500,
    music: "Fashion Forward - Style Beats",
    engagementRate: 8.7,
    trendingScore: 90,
    uploadDate: "2024-07-11T09:00:00Z",
    likeVelocity: 1500,
    shareVelocity: 400,
    aiAnalysis: "Fashion content with transformation appeal. Strong performance among 16-28 female audience.",
    tags: ["fashion", "style", "transformation"]
  },
  {
    id: 6,
    title: "Comedy Skit Gone Viral",
    author: "@funny_moments_24",
    videoUrl: "https://res.cloudinary.com/dbykdi4mw/video/upload/v1760039854/How_to_eliminate_car_vibration_car_cars_carknowledge_drivingtips_carsoft_glwwmg.mov",
    likes: 298700,
    shares: 22100,
    views: 4100000,
    comments: 12000,
    music: "Comedy Gold - Funny Sounds",
    engagementRate: 9.8,
    trendingScore: 98,
    uploadDate: "2024-07-10T20:00:00Z",
    likeVelocity: 3000,
    shareVelocity: 800,
    aiAnalysis: "Comedy content with viral characteristics. Broad appeal across all age groups.",
    tags: ["comedy", "viral", "funny"]
  }
];

const Videos = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<typeof mockVideos[0] | null>(null);
  const [sortedVideos, setSortedVideos] = useState(mockVideos);
  const [sortKey, setSortKey] = useState("trendingScore");
  const [sortDirection, setSortDirection] = useState("desc");
  const { toast } = useToast();

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const sortVideos = (key: string, direction: string) => {
    const sorted = [...mockVideos].sort((a, b) => {
      const aValue = a[key];
      const bValue = b[key];

      if (direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setSortedVideos(sorted);
    setSortKey(key);
    setSortDirection(direction);
  };

  const handleLoadMore = () => {
    // Load more videos logic here (frontend-only)
    toast({
      title: "Loading more videos",
      description: "More videos will be loaded soon!",
    });
  };

  const handleViewDetails = (video: typeof mockVideos[0]) => {
    setSelectedVideo(video);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 gradient-glow opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold gradient-primary bg-clip-text text-transparent mb-6 animate-slide-up">
              Trending TikTok Videos
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
              Discover what's trending with detailed analytics and AI-powered insights
            </p>
            
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search videos..."
                  className="pl-10 h-12 bg-card border-border"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-12 px-6 btn-glow">
                    <Filter className="h-5 w-5 mr-2" />
                    Filters
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Sort By</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => sortVideos('likes', sortDirection)}>Likes</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => sortVideos('shares', sortDirection)}>Shares</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => sortVideos('views', sortDirection)}>Views</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => sortVideos('uploadDate', sortDirection)}>Upload Date</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => sortVideos('engagementRate', sortDirection)}>Engagement Rate</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => sortVideos('likeVelocity', sortDirection)}>Like Velocity</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => sortVideos('shareVelocity', sortDirection)}>Share Velocity</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => sortVideos('trendingScore', sortDirection)}>Trending Score</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Direction</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => sortVideos(sortKey, 'asc')}>
                    <ArrowUp className="h-4 w-4 mr-2" />
                    Ascending
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => sortVideos(sortKey, 'desc')}>
                    <ArrowDown className="h-4 w-4 mr-2" />
                    Descending
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedVideos.map((video, index) => (
              <Card3D key={video.id} className="video-card" id={`video-card-${video.id}`}>
                <div className="bg-card rounded-xl border border-border overflow-hidden shadow-lg">
                  {/* Video Thumbnail */}
                  <div className="relative aspect-[9/16] bg-muted overflow-hidden">
                    {video.videoUrl ? (
                      <video
                        src={video.videoUrl}
                        className="w-full h-full object-cover"
                        autoPlay
                        loop
                        muted
                      ></video>
                    ) : (
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Play Button */}
                    {!video.videoUrl && (
                      <button
                        className="absolute inset-0 flex items-center justify-center group"
                        onClick={() => handleViewDetails(video)}
                      >
                        <div className="bg-primary/80 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform">
                          <Play className="h-8 w-8 text-primary-foreground" />
                        </div>
                      </button>
                    )}

                    {/* Trending Score */}
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-accent/90 backdrop-blur-sm">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {video.trendingScore}
                      </Badge>
                    </div>

                    {/* Video Stats Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold mb-2 line-clamp-2">{video.title}</h3>
                      <div className="flex items-center text-white/80 text-sm mb-2">
                        <User className="h-4 w-4 mr-1" />
                        {video.author}
                      </div>
                      <div className="flex items-center space-x-4 text-white/80 text-sm">
                        <div className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          {formatNumber(video.likes)}
                        </div>
                        <div className="flex items-center">
                          <Share className="h-4 w-4 mr-1" />
                          {formatNumber(video.shares)}
                        </div>
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {formatNumber(video.views)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Video Details */}
                  <div className="p-6">
                    <div className="flex items-center text-sm text-muted-foreground mb-4">
                      <Music className="h-4 w-4 mr-2" />
                      {video.music}
                    </div>

                    {/* Analytics */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-primary">{video.engagementRate}%</div>
                        <div className="text-xs text-muted-foreground">Engagement Rate</div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-secondary">{video.trendingScore}</div>
                        <div className="text-xs text-muted-foreground">Trending Score</div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {video.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    {/* AI Analysis */}
                    <div className="bg-gradient-accent rounded-lg p-4 mb-4">
                      <div className="flex items-center text-sm font-medium mb-2">
                        <BarChart3 className="h-4 w-4 mr-2 text-accent" />
                        AI Analysis
                      </div>
                      <p className="text-sm text-muted-foreground">{video.aiAnalysis}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1 btn-glow"
                        onClick={() => handleViewDetails(video)}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              variant="outline" 
              className="btn-glow"
              onClick={handleLoadMore}
            >
              Load More Videos
            </Button>
          </div>
        </div>
      </section>

      {/* Video Detail Modal */}
      <VideoDetailModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
};

export default Videos;