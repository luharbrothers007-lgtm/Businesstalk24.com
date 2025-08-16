import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockPitches } from "@/data/mock-data";

export default function Pitches() {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [fundingFilter, setFundingFilter] = useState("all");

  const filteredPitches = mockPitches.filter((pitch) => {
    const categoryMatch = categoryFilter === "all" || pitch.category === categoryFilter;
    
    let fundingMatch = true;
    if (fundingFilter !== "all") {
      switch (fundingFilter) {
        case "under-100k":
          fundingMatch = pitch.fundingGoal < 100000;
          break;
        case "100k-500k":
          fundingMatch = pitch.fundingGoal >= 100000 && pitch.fundingGoal <= 500000;
          break;
        case "500k-1m":
          fundingMatch = pitch.fundingGoal > 500000 && pitch.fundingGoal <= 1000000;
          break;
        case "over-1m":
          fundingMatch = pitch.fundingGoal > 1000000;
          break;
      }
    }
    
    return categoryMatch && fundingMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Business Pitches</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Pitches List */}
        <div className="flex-1">
          <div className="grid gap-6">
            {filteredPitches.map((pitch) => (
              <Card
                key={pitch.id}
                className="bg-white border-2 border-black hover:shadow-lg transition-shadow"
                data-testid={`card-pitch-${pitch.id}`}
              >
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{pitch.title}</h3>
                  <p className="text-gray-600 mb-4">{pitch.summary}</p>
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-1 bg-gray-200 text-sm rounded">
                      {pitch.category}
                    </span>
                    <span className="text-sm text-gray-500">
                      ${pitch.fundingGoal.toLocaleString()} goal
                    </span>
                  </div>
                  <Button
                    className="mt-4 bg-warm-orange hover:bg-warm-orange-hover text-white"
                    data-testid={`button-read-more-${pitch.id}`}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            ))}
            
            {filteredPitches.length === 0 && (
              <Card className="bg-white border-2 border-black p-8 text-center">
                <p className="text-gray-600">No pitches match your current filters.</p>
              </Card>
            )}
          </div>
        </div>

        {/* Filters Sidebar */}
        <div className="lg:w-80">
          <Card className="bg-white border-2 border-black p-6 sticky top-24">
            <h3 className="text-lg font-bold mb-4">Filters</h3>
            
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Category</label>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger data-testid="select-category">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Technology">Technology</SelectItem>
                  <SelectItem value="Healthcare">Healthcare</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="Sustainability">Sustainability</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Funding Goal Range</label>
              <Select value={fundingFilter} onValueChange={setFundingFilter}>
                <SelectTrigger data-testid="select-funding">
                  <SelectValue placeholder="Any Amount" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Amount</SelectItem>
                  <SelectItem value="under-100k">Under $100K</SelectItem>
                  <SelectItem value="100k-500k">$100K - $500K</SelectItem>
                  <SelectItem value="500k-1m">$500K - $1M</SelectItem>
                  <SelectItem value="over-1m">Over $1M</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              className="w-full bg-warm-orange hover:bg-warm-orange-hover text-white"
              data-testid="button-apply-filters"
            >
              Apply Filters
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
