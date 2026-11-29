import { useState, useEffect } from "react";
import { MealPlanForm, FormData } from "@/components/MealPlanForm";
import { MealPlanDisplay, MealPlan } from "@/components/MealPlanDisplay";
import { generateMealPlanPDF } from "@/lib/pdfGenerator";
import { useToast } from "@/hooks/use-toast";
import { Utensils, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import { SiteHeader } from "@/components/SiteHeader";
import { AuthPage } from "@/components/AuthPage";

const MealPlanner = () => {
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userName, setUserName] = useState("");
  const [showAuth, setShowAuth] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | undefined>(undefined);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user ?? undefined);
    };
    fetchUser();
  }, []);

  const handleSignIn = () => setShowAuth(true);
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(undefined);
  };

  const generateMealPlan = async (formData: FormData) => {
    setIsLoading(true);
    setUserName(formData.name);

    try {
      const webhookUrl =
        import.meta.env.VITE_N8N_MEAL_PLAN_WEBHOOK_URL ||
        "https://yourn8nserver.com/webhook/meal-plan-generator";
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error response:", errorText);
        throw new Error(`Server error: ${response.status}`);
      }

      // Check if response has content
      const responseText = await response.text();
      console.log("Response text:", responseText);

      if (!responseText || responseText.trim() === "") {
        throw new Error("Empty response from server. Please check your n8n workflow configuration.");
      }

      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error("Failed to parse JSON:", parseError);
        console.error("Response text was:", responseText);
        throw new Error("Invalid JSON response from server");
      }

      console.log("Parsed data:", data);
      setMealPlan(data);

      toast({
        title: "Success!",
        description: "Your personalized meal plan has been generated.",
      });
    } catch (error) {
      console.error("Error generating meal plan:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to generate meal plan. Please try again.";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (mealPlan) {
      generateMealPlanPDF(mealPlan, userName);
      toast({
        title: "PDF Downloaded",
        description: "Your meal plan has been saved as a PDF.",
      });
    }
  };

  const handleRegenerate = () => {
    setMealPlan(null);
  };

  if (showAuth) {
    return (
      <AuthPage onBack={() => setShowAuth(false)} />
    );
  }

  return (
    <>
      <SiteHeader 
        user={user} 
        onSignIn={handleSignIn} 
        onSignOut={handleSignOut} 
      />
      <div className="min-h-screen bg-background">

        {/* Navigation Header */}
        <header className="pt-4 pb-2 px-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
            </Button>
          </div>
        </header>

      {/* Hero Section */}
      <header className="pt-8 pb-8 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-lg border-4 border-primary/10 mb-4 overflow-hidden">
            <img 
              src="/safebiteIcon.JPG" 
              alt="SafeBite Logo" 
              className="w-16 h-16 object-contain"
            />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground animate-in fade-in slide-in-from-bottom-3 duration-500">
            Meal Plan Generator
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            Get a personalized 7-day meal plan tailored to your goals, preferences, and lifestyle
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-16 px-4">
        {!mealPlan ? (
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
            <MealPlanForm onGenerate={generateMealPlan} isLoading={isLoading} />
          </div>
        ) : (
          <MealPlanDisplay
            mealPlan={mealPlan}
            userName={userName}
            onDownloadPDF={handleDownloadPDF}
            onRegenerate={handleRegenerate}
          />
        )}
      </main>

        {/* Footer */}
        <footer className="py-8 text-center text-sm text-muted-foreground">
          <p>© 2025 SafeBite. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default MealPlanner;
