import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { NutritionDisplay } from "./NutritionDisplay";

interface ResultsViewProps {
  analysisResults: any;
  onBack: () => void;
}

export const ResultsView = ({ analysisResults, onBack }: ResultsViewProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8">
          <Button 
             variant="outline" 
             onClick={onBack}
             className="mb-6 hover:scale-105 transition-transform"
           >
             <ArrowLeft className="mr-2 h-4 w-4" />
             Back to Food Analysis
           </Button>

          <div className="flex items-center gap-4 mb-2">
            <div className="h-10 w-1 bg-gradient-to-b from-primary to-transparent rounded-full"></div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
              Analysis Results
            </h1>
          </div>
          <p className="text-sm text-muted-foreground ml-5">Detailed nutritional breakdown and recommendations</p>
        </div>
        
        <NutritionDisplay analysisResults={analysisResults} />
      </div>
    </div>
  );
};
