import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Apple, AlertCircle, CheckCircle2, Lightbulb } from "lucide-react";

interface NutritionDisplayProps {
  analysisResults: any;
}

export const NutritionDisplay = ({ analysisResults }: NutritionDisplayProps) => {
  if (!analysisResults || !analysisResults.food || !analysisResults.food.name) {
    return (
      <Card className="p-8 shadow-[var(--shadow-soft)] h-full flex items-center justify-center">
        <div className="text-center text-muted-foreground space-y-3">
          <Apple className="h-16 w-16 mx-auto mb-4 opacity-20" />
          <p className="font-semibold">No analysis data available</p>
          <p className="text-sm">Please try analyzing again</p>
        </div>
      </Card>
    );
  }

  const foodData = analysisResults.food;
  const analysisData = analysisResults.analysis;

  return (
    <div className="space-y-6">
      <Card className="p-6 sm:p-8 shadow-lg border-2 border-primary/10 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mb-2">
            {foodData.name}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full"></div>
        </div>

        {foodData.nutrition && Object.keys(foodData.nutrition).length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <div className="h-8 w-1 bg-primary rounded-full"></div>
              Nutrition Facts
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.entries(foodData.nutrition).map(([key, value]) => (
                <div key={key} className="bg-gradient-to-br from-accent/40 to-accent/20 rounded-xl p-4 border border-accent/30 hover:border-primary/30 transition-all">
                  <p className="text-xs text-muted-foreground capitalize mb-1">{key}</p>
                  <p className="text-base sm:text-lg font-bold">{value as string}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {foodData.effects && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-bold">Positive Effects</h3>
            </div>
            <p className="text-sm leading-relaxed text-foreground/80 bg-green-50/50 dark:bg-green-900/10 p-4 rounded-lg border border-green-200/30 dark:border-green-800/30">
              {foodData.effects}
            </p>
          </div>
        )}

        {foodData.side_effects && Array.isArray(foodData.side_effects) && foodData.side_effects.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <AlertCircle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-xl font-bold">Potential Side Effects</h3>
            </div>
            <ul className="space-y-2 bg-orange-50/50 dark:bg-orange-900/10 p-4 rounded-lg border border-orange-200/30 dark:border-orange-800/30">
              {foodData.side_effects.map((effect: string, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
                  <span>{effect}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {analysisData && (
          <div className="border-t-2 border-primary/10 pt-8">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <div className="relative">
                <span className="h-3 w-3 rounded-full bg-primary animate-pulse absolute"></span>
                <span className="h-3 w-3 rounded-full bg-primary/50 animate-ping absolute"></span>
              </div>
              <span className="ml-3">Recommendation</span>
            </h3>
            <p className="text-sm leading-relaxed mb-6 bg-primary/5 p-4 rounded-lg border border-primary/10">
              {analysisData.recommendation}
            </p>
            
            {analysisData.health_conditions && Array.isArray(analysisData.health_conditions) && analysisData.health_conditions.length > 0 && (
              <div className="mb-6 space-y-4">
                <h4 className="text-lg font-semibold mb-3">Health-Specific Advice</h4>
                {analysisData.health_conditions.map((hc: any, index: number) => (
                  <div key={index} className="bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-xl p-5 border border-secondary/20 hover:border-secondary/40 transition-all">
                    <Badge variant="secondary" className="mb-3 text-xs font-semibold">
                      {hc.condition}
                    </Badge>
                    <p className="text-sm leading-relaxed text-foreground/80 mb-3">{hc.advice}</p>
                    {hc.related_side_effects && hc.related_side_effects.length > 0 && (
                      <ul className="space-y-1 mt-3 pt-3 border-t border-secondary/20">
                        {hc.related_side_effects.map((effect: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <span className="text-secondary mt-0.5">•</span>
                            <span>{effect}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {analysisData.alternatives && analysisData.alternatives.length > 0 && (
              <div className="mt-6 bg-accent/20 rounded-xl p-5 border border-accent/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Lightbulb className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-lg font-bold">Healthier Alternatives</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysisData.alternatives.map((alt: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs py-1.5 px-3 bg-background/50 hover:bg-primary/10 transition-colors">
                      {alt}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {analysisData.analyzed_at && (
              <p className="text-xs text-muted-foreground mt-6 text-center">
                Analyzed on {new Date(analysisData.analyzed_at).toLocaleString()}
              </p>
            )}
          </div>
        )}
      </Card>
    </div>
  );
};
