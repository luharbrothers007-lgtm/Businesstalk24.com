import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { mockProfile } from "@/data/mock-data";

export default function Profile() {
  const [isPublic, setIsPublic] = useState(mockProfile.isPublic);

  const togglePrivacy = () => {
    setIsPublic(!isPublic);
    // In a real app, this would update the backend
    console.log("Profile visibility changed to:", !isPublic ? "public" : "private");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Profile</h1>
      
      <Card className="bg-white border-2 border-black">
        <CardContent className="p-8">
          {/* Profile Picture and Basic Info */}
          <div className="text-center mb-8">
            <Avatar className="w-24 h-24 mx-auto mb-4 border-2 border-black">
              <AvatarFallback className="text-2xl font-bold text-gray-600 bg-gray-300">
                {mockProfile.initials}
              </AvatarFallback>
            </Avatar>
            <h2 className="text-2xl font-bold mb-2" data-testid="text-profile-name">
              {mockProfile.name}
            </h2>
            <p className="text-gray-600 mb-4" data-testid="text-profile-bio">
              {mockProfile.bio}
            </p>
            <Badge variant="secondary" data-testid="badge-category">
              {mockProfile.category}
            </Badge>
          </div>

          {/* Edit Profile Button */}
          <div className="mb-6">
            <Button
              className="w-full bg-warm-orange hover:bg-warm-orange-hover text-white"
              data-testid="button-edit-profile"
            >
              Edit Profile
            </Button>
          </div>

          {/* Privacy Toggle */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded mb-8">
            <div>
              <h3 className="font-semibold">Profile Visibility</h3>
              <p className="text-sm text-gray-600">Control who can see your profile</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">Private</span>
              <Switch
                checked={isPublic}
                onCheckedChange={togglePrivacy}
                data-testid="switch-privacy"
              />
              <span className="text-sm font-medium">Public</span>
            </div>
          </div>

          {/* Profile Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-gray-50 rounded">
              <div className="text-2xl font-bold" data-testid="stat-connections">
                {mockProfile.stats.connections}
              </div>
              <div className="text-sm text-gray-600">Connections</div>
            </div>
            <div className="p-4 bg-gray-50 rounded">
              <div className="text-2xl font-bold" data-testid="stat-pitches">
                {mockProfile.stats.pitchesViewed}
              </div>
              <div className="text-sm text-gray-600">Pitches Viewed</div>
            </div>
            <div className="p-4 bg-gray-50 rounded">
              <div className="text-2xl font-bold" data-testid="stat-qa">
                {mockProfile.stats.questionsAnswered}
              </div>
              <div className="text-sm text-gray-600">Q&A Contributions</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
