import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, RefreshCw } from 'lucide-react';
import type { CityInputs } from '@/types/city';

interface AIExplanationPanelProps {
  inputs: CityInputs;
  stats: {
    sustainabilityScore: number;
    totalBuildings: number;
    greenAreaCount: number;
    roadCount: number;
  };
}

export function AIExplanationPanel({ inputs, stats }: AIExplanationPanelProps) {
  const [explanation, setExplanation] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  
  const generateExplanation = () => {
    setIsLoading(true);
    
    // Simulated AI response based on inputs
    // In production, this would call the Lovable AI gateway
    setTimeout(() => {
      const greenLevel = inputs.greenPriority === 'high' ? 'extensive' : inputs.greenPriority === 'medium' ? 'moderate' : 'limited';
      const trafficLevel = inputs.trafficDensity > 70 ? 'high' : inputs.trafficDensity > 40 ? 'moderate' : 'low';
      const energyType = inputs.renewablePercent > 50 ? 'renewable-focused' : 'traditional';
      
      const explanations = [
        `**Urban Planning Analysis for ${inputs.scenarioType.charAt(0).toUpperCase() + inputs.scenarioType.slice(1)} Scenario**\n\n`,
        `The city layout accommodates a population of **${inputs.population.toLocaleString()}** with ${greenLevel} green infrastructure.\n\n`,
        `**Zoning Rationale:** Residential zones are strategically placed near green corridors to reduce pollution exposure from ${trafficLevel} traffic density. Commercial districts cluster along arterial roads for accessibility, while industrial zones are positioned downwind and distant from residential areas.\n\n`,
        `**Traffic Analysis:** With ${inputs.trafficDensity}% traffic density, the road network features ${stats.roadCount} road segments including curved arterial roads and secondary connectors. `,
        trafficLevel === 'high' ? 'Consider expanding public transit options and bike lanes to reduce vehicle dependency.\n\n' : 'Current infrastructure supports efficient traffic flow.\n\n',
        `**Sustainability:** The ${energyType} energy approach (${inputs.renewablePercent}% renewable) contributes to a sustainability score of **${stats.sustainabilityScore}%**. `,
        inputs.renewablePercent > 70 ? 'Excellent renewable adoption supports long-term urban resilience.\n\n' : 'Increasing renewable sources would improve environmental outcomes.\n\n',
        `**Recommendations:**\n`,
        `- ${inputs.greenPriority !== 'high' ? 'Expand green corridors to connect existing parks' : 'Maintain current green infrastructure investments'}\n`,
        `- ${inputs.trafficDensity > 60 ? 'Implement traffic calming measures in residential zones' : 'Current traffic levels are manageable'}\n`,
        `- ${inputs.renewablePercent < 50 ? 'Transition power stations to solar/wind hybrid systems' : 'Continue renewable energy expansion'}\n`,
      ];
      
      setExplanation(explanations.join(''));
      setIsLoading(false);
    }, 1500);
  };

  useEffect(() => {
    generateExplanation();
  }, []);

  return (
    <Card className="glass-panel border-0 h-full flex flex-col">
      <CardHeader className="pb-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            AI Planning Analysis
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={generateExplanation}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Analyzing city plan...</span>
            </div>
          </div>
        ) : (
          <div className="prose prose-sm dark:prose-invert max-w-none">
            {explanation.split('\n').map((line, i) => {
              if (line.startsWith('**') && line.endsWith('**')) {
                return <h4 key={i} className="font-semibold text-foreground mt-3 mb-1">{line.replace(/\*\*/g, '')}</h4>;
              }
              if (line.startsWith('- ')) {
                return <li key={i} className="text-sm text-muted-foreground ml-4">{line.substring(2)}</li>;
              }
              if (line.includes('**')) {
                const parts = line.split(/\*\*(.+?)\*\*/g);
                return (
                  <p key={i} className="text-sm text-muted-foreground leading-relaxed">
                    {parts.map((part, j) => 
                      j % 2 === 1 ? <strong key={j} className="text-foreground">{part}</strong> : part
                    )}
                  </p>
                );
              }
              return line ? <p key={i} className="text-sm text-muted-foreground leading-relaxed">{line}</p> : null;
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
