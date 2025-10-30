import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User, Session } from "@supabase/supabase-js";
import { AuthPage } from "@/components/AuthPage";
import { FoodAnalysis } from "@/components/FoodAnalysis";
import { ResultsView } from "@/components/ResultsView";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [currentView, setCurrentView] = useState<"dashboard" | "results" | "auth">("dashboard");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const initAuth = async () => {
      try {
        // Check if Supabase is configured
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
        
        if (!supabaseUrl || !supabaseKey) {
          setError("Supabase is not configured. Please check your environment variables.");
          setLoading(false);
          return;
        }

        // Set up auth state listener
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
          (event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
          }
        );

        // Check for existing session
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          setError(`Authentication error: ${sessionError.message}`);
        } else {
          setSession(session);
          setUser(session?.user ?? null);
        }
        
        setLoading(false);

        return () => subscription.unsubscribe();
      } catch (err: any) {
        setError(`Failed to initialize: ${err.message}`);
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="text-center">
          <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
        <Card className="max-w-md w-full p-6 shadow-[var(--shadow-soft)]">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-semibold mb-2">Configuration Error</h2>
              <p className="text-sm text-muted-foreground mb-4">{error}</p>
              <p className="text-xs text-muted-foreground">
                Please ensure your .env file is properly configured with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
              </p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  // Show auth page only when explicitly in auth view
  if (currentView === "auth") {
    return (
      <>
        <SiteHeader 
          user={user ?? undefined} 
          onSignIn={() => setCurrentView("auth")} 
          onSignOut={async () => { await supabase.auth.signOut(); }} 
        />
        <AuthPage onBack={() => setCurrentView("dashboard")} />
      </>
    );
  }

  if (currentView === "results" && analysisResults) {
    return (
      <>
        <SiteHeader 
          user={user ?? undefined} 
          onSignIn={() => setCurrentView("auth")} 
          onSignOut={async () => { await supabase.auth.signOut(); }} 
        />
        <ResultsView 
          analysisResults={analysisResults}
          onBack={() => {
            setCurrentView("dashboard");
            setAnalysisResults(null);
          }}
        />
      </>
    );
  }

  return (
    <>
      <SiteHeader 
        user={user ?? undefined} 
        onSignIn={() => setCurrentView("auth")} 
        onSignOut={async () => { await supabase.auth.signOut(); }} 
      />
      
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
      
      <FoodAnalysis 
        user={user ?? undefined}
        onNavigateToAuth={() => setCurrentView("auth")}
        onShowResults={(analysis: any) => {
          setAnalysisResults(analysis);
          setCurrentView("results");
        }}
      />
    </>
  );
};

export default Index;
