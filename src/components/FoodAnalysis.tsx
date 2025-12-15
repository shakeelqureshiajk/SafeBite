import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Camera, Loader2, Utensils, ArrowRight } from "lucide-react";
import { ImageUpload } from "./ImageUpload";
import { User } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";

interface FoodAnalysisProps {
  user?: User;
  onNavigateToAuth: () => void;
  onShowResults: (analysis: any) => void;
}

export const FoodAnalysis = ({ user, onNavigateToAuth, onShowResults }: FoodAnalysisProps) => {
  const [healthCondition, setHealthCondition] = useState("");
  const [foodName, setFoodName] = useState("");
  const [foodImage, setFoodImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const lettersPattern = /^[A-Za-z\s]+$/;

  const handleInputChange = (field: "foodName" | "healthCondition", value: string) => {
    // Strip any non-letter/space characters
    const sanitizedValue = value.replace(/[^A-Za-z\s]/g, "");
    
    if (field === "foodName") {
      setFoodName(sanitizedValue);
    } else {
      setHealthCondition(sanitizedValue);
    }
  };

  const handleSubmit = async () => {
    // Validate inputs - at least one of food name or image is required
    if (!foodName && !foodImage) {
      toast({
        title: "Input Required",
        description: "Please provide either a food name or upload an image.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      // Prepare FormData for webhook
      const formData = new FormData();
      
      // Add boolean flag to indicate if image is included
      formData.append("has_image", foodImage ? "true" : "false");
      
      if (foodName) {
        formData.append("food_name", foodName);
      }
      
      if (healthCondition) {
        formData.append("health_condition", healthCondition);
      }
      
      if (foodImage) {
        // Send the actual file to webhook
        formData.append("food_image", foodImage, foodImage.name);
      }

      // Call n8n webhook
      const webhookUrl = "https://n8n-vps.techbize.com/webhook/food-analysis";

      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        body: formData,
      });

      if (!webhookResponse.ok) {
        const errorText = await webhookResponse.text();
        console.error('Webhook Error:', {
          status: webhookResponse.status,
          statusText: webhookResponse.statusText,
          response: errorText
        });
        throw new Error('SERVICE_ERROR');
      }

      // Check if response has content
      const responseText = await webhookResponse.text();
      if (!responseText || responseText.trim() === '') {
        console.error('Empty Response Error:', 'Webhook returned no content');
        throw new Error('EMPTY_RESPONSE');
      }

      // Try to parse JSON
      let analysisData;
      try {
        const parsedResponse = JSON.parse(responseText);
        // Extract the actual data from the output wrapper
        analysisData = parsedResponse.output || parsedResponse;
      } catch (parseError) {
        console.error('Parse Error:', {
          error: parseError,
          response: responseText.substring(0, 200)
        });
        throw new Error('INVALID_RESPONSE');
      }

      // Validate that we have actual data
      if (!analysisData || !analysisData.food || !analysisData.food.name) {
        console.error('Incomplete Data Error:', analysisData);
        throw new Error('INCOMPLETE_DATA');
      }

      toast({
        title: "Analysis complete!",
        description: "Your nutrition analysis is ready.",
      });

      // Show results in new view
      onShowResults(analysisData);
    } catch (error: any) {
      console.error('Analysis Error:', error);
      
      // User-friendly error messages
      const errorMessages: Record<string, string> = {
        'SERVICE_ERROR': 'Our analysis service is temporarily unavailable. Please try again in a moment.',
        'EMPTY_RESPONSE': 'We couldn\'t process your request. Please try again.',
        'INVALID_RESPONSE': 'Something went wrong with the analysis. Please try again.',
        'INCOMPLETE_DATA': 'Analysis completed but results were incomplete. Please try again.'
      };
      
      const friendlyMessage = errorMessages[error.message] || 
        'Unable to analyze food at the moment. Please check your input and try again.';
      
      toast({
        title: "Analysis Failed",
        description: friendlyMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.15)_1px,transparent_0)] bg-[length:24px_24px] opacity-30"></div>
      <div className="relative z-10">
        <div className="max-w-6xl mx-auto p-4 sm:p-6 md:p-8">

          {/* Main content - centered single column */}
          <div className="max-w-3xl mx-auto">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 transition-all">
                <section className="relative">
                  {/* Section Background */}
                  <div className="absolute inset-0 bg-white rounded-3xl shadow-lg border border-slate-200/50"></div>
                  <div className="relative z-10 p-8 sm:p-10">
                    <div className="space-y-8">
                      <div className="text-center space-y-6">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-md mb-4">
                          <span className="text-4xl">🔍</span>
                        </div>
                        <div className="space-y-3">
                          <h2 className="text-4xl sm:text-5xl font-bold text-slate-800">
                            Food Analysis
                          </h2>
                          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                            Analyze any food by name or image to get detailed nutritional information and personalized recommendations
                          </p>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <Card className="p-6 shadow-md hover:shadow-lg transition-all border-slate-200/50 hover:border-blue-300/50 bg-gradient-to-br from-slate-50 to-white">
                          <div className="space-y-4">
                            <Label htmlFor="food-name" className="text-lg font-semibold flex items-center gap-3 text-slate-700">
                              <span className="text-2xl">🍽️</span>
                              Food Name
                            </Label>
                            <Input
                              id="food-name"
                              placeholder="e.g., Apple, Chicken Breast, Broccoli"
                              value={foodName}
                              onChange={(e) => handleInputChange("foodName", e.target.value)}
                              className="text-base h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
                            />
                            <p className="text-sm text-slate-500">
                              Enter the name of the food you want to analyze
                            </p>
                          </div>
                        </Card>

                        <Card className="p-6 shadow-md hover:shadow-lg transition-all border-slate-200/50 hover:border-blue-300/50 bg-gradient-to-br from-slate-50 to-white">
                          <h2 className="text-lg font-semibold mb-4 flex items-center gap-3 text-slate-700">
                            <Camera className="h-6 w-6 text-blue-600" />
                            Upload Image
                          </h2>
                          <ImageUpload onImageSelected={setFoodImage} />
                        </Card>

                        <Card className="p-6 shadow-md hover:shadow-lg transition-all border-slate-200/50 hover:border-blue-300/50 bg-gradient-to-br from-slate-50 to-white">
                          <div className="space-y-4">
                            <Label htmlFor="health-condition" className="text-lg font-semibold flex items-center gap-3 text-slate-700">
                              <span className="text-2xl">❤️</span>
                              Health Condition
                            </Label>
                            <Input
                              id="health-condition"
                              placeholder="e.g., diabetic, hypertensive, pregnant"
                              value={healthCondition}
                              onChange={(e) => handleInputChange("healthCondition", e.target.value)}
                              className="text-base h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
                            />
                            <p className="text-sm text-slate-500">
                              Add any health conditions for personalized recommendations
                            </p>
                          </div>
                        </Card>

                        <Button
                          onClick={handleSubmit}
                          disabled={loading || (!foodName && !foodImage)}
                          size="lg"
                          className="w-full h-14 text-lg font-semibold shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 text-white"
                        >
                          {loading ? (
                            <>
                              <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                              Analyzing...
                            </>
                          ) : (
                            <>
                              <span className="mr-2 text-xl">🔍</span>
                              Analyze Food
                            </>
                          )}
                        </Button>
                        {!foodName && !foodImage && (
                          <div className="text-center bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-xl border border-amber-200">
                            <p className="text-sm text-amber-700">
                              Please provide a food name or upload an image to analyze
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </section>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="py-8 text-center text-sm text-slate-500 mt-16">
          <p>© 2025 SafeBite. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};
