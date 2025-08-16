import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockStories } from "@/data/mock-data";

export default function Stories() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Success Stories</h1>
      
      <div className="grid gap-8">
        {mockStories.map((story) => (
          <Card
            key={story.id}
            className="bg-white border-2 border-black hover:shadow-lg transition-shadow"
            data-testid={`card-story-${story.id}`}
          >
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">{story.title}</h2>
              <p className="text-gray-600 mb-4">{story.excerpt}</p>
              <Button
                className="bg-warm-orange hover:bg-warm-orange-hover text-white"
                data-testid={`button-read-more-${story.id}`}
              >
                Read More
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
