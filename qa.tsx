import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp } from "lucide-react";
import { mockQuestions } from "@/data/mock-data";

export default function QA() {
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const toggleQuestion = (questionId: string) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Q&A Community</h1>
      
      <div className="grid gap-6">
        {mockQuestions.map((question) => (
          <Card
            key={question.id}
            className="bg-white border-2 border-black cursor-pointer hover:shadow-lg transition-shadow"
            data-testid={`card-question-${question.id}`}
          >
            <CardContent className="p-6">
              <div
                onClick={() => toggleQuestion(question.id)}
                className="flex justify-between items-start mb-4"
              >
                <h3 className="text-lg font-bold flex-1 pr-4">{question.title}</h3>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">{question.category}</Badge>
                  {expandedQuestion === question.id ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </div>
              </div>
              
              <div className="flex items-center text-sm text-gray-600">
                <span>{question.answerCount} answers</span>
                <span className="mx-2">•</span>
                <span>Updated 2 hours ago</span>
              </div>
              
              {/* Expanded Thread Content */}
              {expandedQuestion === question.id && (
                <div className="mt-6 border-t pt-6">
                  <div className="space-y-4">
                    {question.answers?.map((answer) => (
                      <div
                        key={answer.id}
                        className="bg-gray-50 p-4 rounded"
                        data-testid={`answer-${answer.id}`}
                      >
                        <div className="font-semibold mb-2">{answer.author}</div>
                        <p className="text-gray-700">{answer.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
