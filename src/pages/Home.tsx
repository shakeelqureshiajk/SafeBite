import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { SiteHeader } from "@/components/SiteHeader";
import { AuthPage } from "@/components/AuthPage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Apple, 
  Utensils, 
  Shield, 
  Zap, 
  Users, 
  Star, 
  ArrowRight, 
  CheckCircle,
  BarChart3,
  Heart,
  Target,
  Clock
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const fetchUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
        if (session?.user) {
          setShowAuth(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleSignIn = () => setShowAuth(true);
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  if (loading) {
    return (
      <>
        <SiteHeader 
          user={user ?? undefined} 
          onSignIn={handleSignIn} 
          onSignOut={handleSignOut} 
        />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Loading...</p>
          </div>
        </div>
      </>
    );
  }

  if (showAuth) {
    return (
      <AuthPage onBack={() => setShowAuth(false)} />
    );
  }

  return (
    <>
      <SiteHeader 
        user={user ?? undefined} 
        onSignIn={handleSignIn} 
        onSignOut={handleSignOut} 
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-8">
              {/* Logo and Brand */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center shadow-2xl">
                    <img 
                      src="/safebiteIcon.JPG" 
                      alt="SafeBite" 
                      className="w-16 h-16 object-contain rounded-full"
                    />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-800 leading-tight">
                  Welcome to{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    SafeBite
                  </span>
                </h1>
                
                <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                  Your trusted companion for smart nutrition analysis and personalized meal planning
                </p>

                <div className="flex flex-wrap justify-center gap-4 mt-8">
                  <Badge variant="secondary" className="px-4 py-2 text-sm font-semibold bg-blue-100 text-blue-800">
                    <Shield className="w-4 h-4 mr-2" />
                    Trusted & Reliable
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 text-sm font-semibold bg-green-100 text-green-800">
                    <Star className="w-4 h-4 mr-2" />
                    4.9/5 Rating
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 text-sm font-semibold bg-purple-100 text-purple-800">
                    <Zap className="w-4 h-4 mr-2" />
                    Instant Analysis
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Our Services
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Choose from our comprehensive suite of nutrition and meal planning tools
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Food Analysis Service */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:scale-105">
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                      <Apple className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-slate-800">Food Analysis</CardTitle>
                      <CardDescription className="text-slate-600">Comprehensive nutrition breakdown</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-slate-700">Detailed nutritional information</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-slate-700">Health recommendations</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-slate-700">Alternative suggestions</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-slate-700">Image & text analysis</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      onClick={() => navigate("/food-analysis")}
                      className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all"
                    >
                      Start Food Analysis
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Meal Planning Service */}
              <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:scale-105">
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                      <Utensils className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-slate-800">Meal Planning</CardTitle>
                      <CardDescription className="text-slate-600">Personalized 7-day meal plans</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-slate-700">Customized to your goals</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-slate-700">Dietary preferences support</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-slate-700">Shopping list generation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-slate-700">PDF download available</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      onClick={() => navigate("/meal-planner")}
                      className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl transition-all"
                    >
                      Create Meal Plan
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-white/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Why Choose SafeBite?
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                We combine cutting-edge technology with nutritional expertise to deliver results you can trust
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Accurate Analysis</h3>
                <p className="text-slate-600">Get precise nutritional data and health insights based on the latest research</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Health-Focused</h3>
                <p className="text-slate-600">Personalized recommendations that support your health and wellness goals</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Target className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Goal-Oriented</h3>
                <p className="text-slate-600">Tailored meal plans and advice designed to help you achieve your objectives</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-12 text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Transform Your Nutrition?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Join thousands of users who trust SafeBite for their nutrition and meal planning needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => navigate("/food-analysis")}
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 text-lg"
                >
                  Start Food Analysis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  onClick={() => navigate("/meal-planner")}
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 text-lg"
                >
                  Plan Your Meals
                  <Utensils className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 bg-slate-800 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                    <img 
                      src="/safebiteIcon.JPG" 
                      alt="SafeBite" 
                      className="w-6 h-6 object-contain rounded-full"
                    />
                  </div>
                  <span className="text-xl font-bold">SafeBite</span>
                </div>
                <p className="text-slate-300 text-sm">
                  Your trusted companion for smart nutrition analysis and personalized meal planning.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold">Services</h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li><a href="/" className="hover:text-white transition-colors">Food Analysis</a></li>
                  <li><a href="/meal-planner" className="hover:text-white transition-colors">Meal Planning</a></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold">Features</h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li>Nutritional Analysis</li>
                  <li>Health Recommendations</li>
                  <li>Meal Plan Generation</li>
                  <li>PDF Downloads</li>
                </ul>
              </div>

  
            </div>

            <div className="border-t border-slate-700 pt-8 text-center">
              <p className="text-slate-400 text-sm">© 2025 SafeBite. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Home;
