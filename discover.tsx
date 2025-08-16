import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, TrendingUp, Users, Star } from "lucide-react";
import { mockPitches, mockStories } from "@/data/mock-data";

export default function Discover() {
  const featuredPeople = [
    { name: "Sarah Chen", title: "Tech Entrepreneur", category: "AI/ML", initials: "SC" },
    { name: "Mike Rodriguez", title: "Angel Investor", category: "Sustainability", initials: "MR" },
    { name: "Dr. Emily Watson", title: "Healthcare CEO", category: "HealthTech", initials: "EW" },
    { name: "Alex Kim", title: "FinTech Founder", category: "Finance", initials: "AK" },
  ];

  const trendingTopics = [
    { name: "#TechStartups", posts: "2.3k", growth: "+15%" },
    { name: "#SeriesA", posts: "1.8k", growth: "+12%" },
    { name: "#SustainableBusiness", posts: "1.2k", growth: "+8%" },
    { name: "#FinTech", posts: "987", growth: "+22%" },
    { name: "#AIInnovation", posts: "765", growth: "+35%" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover</h1>
          <p className="text-gray-600">Explore trending topics, featured people, and exciting opportunities</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Trending Topics */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-warm-orange" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {trendingTopics.map((topic) => (
                    <div
                      key={topic.name}
                      className="p-4 border border-gray-200 rounded-lg hover:border-warm-orange transition-colors cursor-pointer"
                      data-testid={`trending-topic-${topic.name.replace('#', '')}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-warm-orange">{topic.name}</h3>
                        <Badge variant="secondary" className="text-green-600 bg-green-50">
                          {topic.growth}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{topic.posts} posts this week</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Featured Pitches */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2 text-warm-orange" />
                  Featured Pitches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPitches.slice(0, 3).map((pitch) => (
                    <div
                      key={pitch.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-warm-orange transition-colors"
                      data-testid={`featured-pitch-${pitch.id}`}
                    >
                      <h3 className="font-bold mb-2">{pitch.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{pitch.summary}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{pitch.category}</Badge>
                        <span className="text-sm text-gray-500">
                          ${pitch.fundingGoal.toLocaleString()} goal
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Featured Stories */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2 text-warm-orange" />
                  Featured Success Stories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockStories.slice(0, 2).map((story) => (
                    <div
                      key={story.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-warm-orange transition-colors"
                      data-testid={`featured-story-${story.id}`}
                    >
                      <h3 className="font-bold mb-2">{story.title}</h3>
                      <p className="text-gray-600 text-sm">{story.excerpt.slice(0, 150)}...</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Featured People */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 mr-2 text-warm-orange" />
                  Featured People
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {featuredPeople.map((person) => (
                  <div key={person.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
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
                      className="border-warm-orange text-warm-orange hover:bg-warm-orange hover:text-white"
                      data-testid={`follow-${person.name.replace(' ', '-')}`}
                    >
                      Follow
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Search Suggestions */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Search className="w-5 h-5 mr-2 text-warm-orange" />
                  Popular Searches
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {["Seed funding", "Tech startups", "Angel investors", "Business mentors", "Pitch decks"].map((search) => (
                  <div
                    key={search}
                    className="px-3 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer text-sm"
                    data-testid={`search-suggestion-${search.replace(' ', '-')}`}
                  >
                    {search}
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