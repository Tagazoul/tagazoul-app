import React, { useState, useEffect } from 'react';
import { AlertCircleIcon, Info } from 'lucide-react';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Spinner } from './ui/spinner';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface RecommendationBubbleProps {
  title: string;
  content: string;
  onSelect: () => void;
}

interface ComponentWithIcon {
  component: string;
  src: string;
}

interface AiStackResponse {
  framework?: ComponentWithIcon[];
  database?: ComponentWithIcon[];
  core_libraries_sdks?: ComponentWithIcon[];
  deployment?: ComponentWithIcon[];
  additional_components?: ComponentWithIcon[];
  remark: string;
  reasoning?: string;
}

const RecommendationBubble: React.FC<RecommendationBubbleProps> = ({ title, content, onSelect }) => {
  return (
    <div 
      className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onSelect}
    >
      <h3 className="font-medium text-sm text-gray-700 mb-1">{title}</h3>
      <p className="text-xs text-gray-500">{content}</p>
    </div>
  );
};

const AiStackTab: React.FC = () => {
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<AiStackResponse | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [loadingText, setLoadingText] = useState("thinking...");

  const loadingStates = [
    "Evaluating Requirements",
    "Selecting Framework",
    "Searching Available Libraries",
    "Verifying Implementation Details",
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isLoading) {
      let index = 0;
      setLoadingText(loadingStates[index]);
      interval = setInterval(() => {
        index++;
        if (index < loadingStates.length) {
          setLoadingText(loadingStates[index]);
        } else if (interval) {
          clearInterval(interval);
        }
      }, 5000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isLoading]);

  const renderCategoryBadges = (category: string, components?: ComponentWithIcon[]) => {
    // Don't display if no components or empty array
    if (!components || components.length === 0) {
      return null;
    }

    return (
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2 capitalize">{category.replace('_', ' ')}</h4>
        <div className="flex flex-wrap gap-2">
          {components.map(({ component, src }, index) => (
            <span 
              key={index} 
              className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
            >
              {src && (
                <img 
                  src={src} 
                  alt={component} 
                  className="w-4 h-4 object-contain" 
                  onError={(e) => {
                    // Hide image if it fails to load
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              )}
              {component}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const recommendations = [
    {
      title: 'Legal Update',
      content: 'Send a daily summary of the legal articles in given websites to my mailbox'
    },
    {
      title: 'Production Data Anomaly Detection',
      content: 'Train a small model to detect anomalous data in production data (numerical time-series) and make its prediction available through API'
    },
    {
      title: 'Task Management Tool',
      content: 'Develop a productivity app with project tracking and collaboration'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setIsLoading(true);
    setResponse(null);
    setQuotaExceeded(false);

    try {
      const res = await fetch('/api/ai_stack', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userInput }),
      });

      if (res.status === 429) {
        setQuotaExceeded(true);
        setIsLoading(false);
        return;
      }

      if (!res.ok) {
        throw new Error('API request failed');
      }
      
      if (!res.body) {
        throw new Error("Response body is empty");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
          const { done, value } = await reader.read();
          if (done) {
              break;
          }

          buffer += decoder.decode(value, { stream: true });

          let newlineIndex;
          while ((newlineIndex = buffer.indexOf('\n')) !== -1) {
              const line = buffer.slice(0, newlineIndex).trim();
              buffer = buffer.slice(newlineIndex + 1);

              if (line === '') continue;

              try {
                  const parsed = JSON.parse(line);
                  setResponse(prev => prev ? { ...prev, ...parsed } : parsed);
              } catch (error) {
                  console.error("Failed to parse stream line:", line, error);
              }
          }
      }

      if (buffer.trim() !== '') {
        try {
            const parsed = JSON.parse(buffer);
            setResponse(prev => prev ? { ...prev, ...parsed } : parsed);
        } catch (error) {
            console.error("Failed to parse final stream buffer:", buffer, error);
        }
      }

    } catch (error) {
      console.error('Error:', error);
      setResponse(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 container mx-auto" style={{ maxWidth: '75rem' }}>
      {/* Quota Exceeded Alert */}
      {quotaExceeded && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircleIcon />
          <AlertTitle>Daily AI request limit exceeded</AlertTitle>
          <AlertDescription>
            You have reached your daily limit of AI requests. Please try again tomorrow.
          </AlertDescription>
        </Alert>
      )}

      {/* Recommendation Bubbles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {recommendations.map((rec, index) => (
          <RecommendationBubble
            key={index}
            title={rec.title}
            content={rec.content}
            onSelect={() => setUserInput(rec.content)}
          />
        ))}
      </div>

      {/* Welcome Section */}
      <div className="flex items-center gap-4 mb-6">
        <img 
          src="/ai_stack_pp.png" 
          alt="AI Stack Logo" 
          className="w-12 h-12 rounded-full object-cover"
        />
        <h2 className="text-lg font-semibold text-gray-800">Tell me about your application ideas</h2>
      </div>

      {/* User Input */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="relative">
          <Textarea
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                if (e.shiftKey) {
                  // Shift+Enter: Add line break (default behavior)
                  return;
                }
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Describe your application requirements..."
            className="pr-16 min-h-[120px] max-h-[300px] resize-none bg-gray-50 border border-gray-300 text-gray-900"
            disabled={isLoading}
          />
          <Button
            type="submit"
            disabled={!userInput.trim() || isLoading}
            size="icon"
            className="absolute bottom-4 right-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </Button>
        </div>
      </form>

      {/* Response Card */}
      {(isLoading || response) && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <img 
                src="/ai_stack_pp.png" 
                alt="AI Stack Logo" 
                className="w-10 h-10 rounded-full object-cover"
              />
              <h3 className="text-lg font-medium text-gray-800">My technical stack recommendation is:</h3>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {response && (
              <div>
                {/* Display each category as badges */}
                {renderCategoryBadges('framework', response.framework)}
                {renderCategoryBadges('database', response.database)}
                {renderCategoryBadges('core_libraries_sdks', response.core_libraries_sdks)}
                {renderCategoryBadges('deployment', response.deployment)}
                {renderCategoryBadges('additional_components', response.additional_components)}
                
                {/* Display remarks at the bottom */}
                {response.remark && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center mb-2">
                        <h4 className="text-sm font-medium text-gray-700">Remarks:</h4>
                        {response.reasoning && (
                            <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="ghost" size="icon" className="ml-2 h-5 w-5">
                                <Info className="h-4 w-4 text-gray-700" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-150 max-h-[200px] overflow-y-auto p-4">
                                <div className="text-gray-500 text-xs">
                                    <p>{response.reasoning}</p>
                                </div>
                            </PopoverContent>
                            </Popover>
                        )}
                    </div>
                    <p className="text-sm text-gray-600">{response.remark}</p>
                  </div>
                )}
              </div>
            )}
            
            {isLoading && (
              <div className="flex items-center justify-center py-10">
                <div className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50">
                  <Spinner className="h-8 w-8" />
                  <span className="text-gray-600 font-medium">{loadingText}</span>
                </div>
              </div>
            )}

            {!isLoading && !response && (
              <div className="text-center py-10 text-gray-500">
                No response yet. Please enter your application requirements and submit.
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AiStackTab;

