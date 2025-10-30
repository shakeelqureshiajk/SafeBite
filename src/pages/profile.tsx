import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Save, User as UserIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { AuthPage } from "@/components/AuthPage";

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [country, setCountry] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSignIn = () => setShowAuth(true);
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const fetchUser = async () => {
      try {
        const { data: { user }, error } = await supabase.auth.getUser();
        
        if (error) {
          toast({
            title: "Error",
            description: "Failed to fetch user data",
            variant: "destructive",
          });
          navigate("/");
          return;
        }

        if (!user) {
          navigate("/");
          return;
        }

        setUser(user);
        
        // Load user metadata
        const metadata = user.user_metadata || {};
        setName(metadata.name || "");
        setPhone(metadata.phone || "");
        setCountryCode(metadata.countryCode || "");
        setAge(metadata.age || "");
        setGender(metadata.gender || "");
        setCountry(metadata.country || "");
        
      } catch (error) {
        console.error("Error fetching user:", error);
        toast({
          title: "Error",
          description: "An unexpected error occurred",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate, toast]);

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          name,
          phone,
          countryCode,
          age,
          gender,
          country,
        }
      });

      if (error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success",
          description: "Profile updated successfully",
        });
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (showAuth) {
    return (
      <AuthPage onBack={() => setShowAuth(false)} />
    );
  }

  if (loading) {
    return (
      <>
        <SiteHeader 
          user={user ?? undefined} 
          onSignIn={handleSignIn} 
          onSignOut={handleSignOut} 
        />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600">Loading profile...</p>
          </div>
        </div>
      </>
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
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4 text-slate-600 hover:text-slate-800"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <UserIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Profile</h1>
              <p className="text-slate-600">Manage your account information</p>
            </div>
          </div>
        </div>

        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl text-slate-800">Personal Information</CardTitle>
            <CardDescription className="text-slate-600">
              Update your personal details and preferences
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 font-medium">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={user?.email || ""}
                disabled
                className="h-12 border-slate-300 bg-slate-50 text-slate-500 cursor-not-allowed"
              />
              <p className="text-sm text-slate-500">Email cannot be changed</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-700 font-medium">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <Label htmlFor="countryCode" className="text-slate-700 font-medium">Country Code</Label>
                <Input
                  id="countryCode"
                  type="text"
                  placeholder="+1"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="phone" className="text-slate-700 font-medium">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="555-123-4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="age" className="text-slate-700 font-medium">Age</Label>
                <Input
                  id="age"
                  type="number"
                  min="0"
                  placeholder="e.g. 30"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender" className="text-slate-700 font-medium">Gender</Label>
                <Input
                  id="gender"
                  type="text"
                  placeholder="e.g. Male / Female / Other"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="country" className="text-slate-700 font-medium">Country</Label>
              <Input
                id="country"
                type="text"
                placeholder="e.g. United States"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="pt-4">
              <Button
                onClick={handleSave}
                disabled={saving}
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Footer */}
        <footer className="py-8 text-center text-sm text-slate-500 mt-8">
          <p>© 2025 SafeBite. All rights reserved.</p>
        </footer>
      </div>
      </div>
    </>
  );
};

export default Profile;