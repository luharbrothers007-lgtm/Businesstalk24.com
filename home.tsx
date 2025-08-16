import PostCreation from "@/components/ui/post-creation";
import SocialFeed from "@/components/ui/social-feed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Users, MessageSquare, Plus } from "lucide-react";

export default function Home() {
  const trendingTopics = [
    { name: "#TechStartups", posts: "2.3k posts" },
    { name: "#SeriesA", posts: "1.8k posts" },
    { name: "#SustainableBusiness", posts: "1.2k posts" },
    { name: "#FinTech", posts: "987 posts" },
    { name: "#AIInnovation", posts: "765 posts" },
  ];

  const suggestedConnections = [
    { name: "Sarah Chen", title: "Serial Entrepreneur", category: "Tech", initials: "SC" },
    { name: "Mike Rodriguez", title: "Angel Investor", category: "Sustainability", initials: "MR" },
    { name: "Dr. Emily Watson", title: "Healthcare CEO", category: "HealthTech", initials: "EW" },
    { name: "Alex Kim", title: "FinTech Founder", category: "Finance", initials: "AK" },
  ];

  const businessGroups = [
    { name: "Startup Founders", members: "12.5k", category: "Entrepreneurship" },
    { name: "Angel Investors Network", members: "8.2k", category: "Investment" },
    { name: "Tech Entrepreneurs", members: "15.7k", category: "Technology" },
    { name: "Women in Business", members: "9.1k", category: "Community" },
    { name: "SaaS Builders", members: "6.8k", category: "Software" },
    { name: "E-commerce Experts", members: "5.3k", category: "Retail" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Trending Topics */}
            <Card className="bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <TrendingUp className="w-5 h-5 mr-2 text-warm-orange" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {trendingTopics.map((topic) => (
                  <div key={topic.name} className="flex items-center justify-between py-2 hover:bg-gray-50 rounded px-2 cursor-pointer">
                    <div>
                      <p className="font-medium text-warm-orange">{topic.name}</p>
                      <p className="text-sm text-gray-500">{topic.posts}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Suggested Connections */}
            <Card className="bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <Users className="w-5 h-5 mr-2 text-warm-orange" />
                  Suggested Connections
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {suggestedConnections.slice(0, 4).map((person) => (
                  <div key={person.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                        {person.initials}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{person.name}</p>
                        <p className="text-xs text-gray-500">{person.title}</p>
                        <Badge variant="outline" className="text-xs mt-1">
                          {person.category}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs border-warm-orange text-warm-orange hover:bg-warm-orange hover:text-white"
                      data-testid={`connect-${person.name.replace(' ', '-')}`}
                    >
                      Connect
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-4">
            <PostCreation />
            <SocialFeed />
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Join Groups */}
            <Card className="bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <MessageSquare className="w-5 h-5 mr-2 text-warm-orange" />
                  Join Groups
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {businessGroups.map((group) => (
                  <div key={group.name} className="border border-gray-200 rounded-lg p-3 hover:border-warm-orange transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{group.name}</h4>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs border-warm-orange text-warm-orange hover:bg-warm-orange hover:text-white"
                        data-testid={`join-${group.name.replace(/\s+/g, '-')}`}
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Join
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500">{group.members} members</p>
                    <Badge variant="secondary" className="text-xs mt-1">
                      {group.category}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
