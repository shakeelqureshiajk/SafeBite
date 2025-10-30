import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
// Using SafeBite logo image in the form header

interface AuthPageProps {
  onBack?: () => void;
}

export const AuthPage = ({ onBack }: AuthPageProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+1");
  const [age, setAge] = useState<string>("");
  const [gender, setGender] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast({
          title: "Welcome back!",
          description: "Successfully signed in.",
        });
        if (onBack) {
          setTimeout(() => onBack(), 500);
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: {
              name: name,
              phone: phone,
              country_code: countryCode,
              age: age ? Number(age) : undefined,
              gender: gender,
              country: country,
            },
          },
        });
        if (error) throw error;
        
        // Check if email confirmation is required
        if (data?.user?.identities && data.user.identities.length === 0) {
          toast({
            title: "Email already registered",
            description: "This email is already in use. Please sign in instead.",
            variant: "destructive",
          });
          setIsLogin(true);
        } else if (data?.user && !data.session) {
          toast({
            title: "Verification email sent!",
            description: "Please check your email (including spam folder) to verify your account.",
          });
        } else {
          toast({
            title: "Account created!",
            description: "You're all set. You can now sign in.",
          });
        }
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-emerald-50 p-3 sm:p-4">
      <Card className="w-full max-w-md p-6 sm:p-8 shadow-md rounded-2xl border border-slate-200/50">
        <div className="flex items-center justify-center mb-6">
          <div className="h-16 w-16 rounded-full bg-white border-4 border-primary/20 shadow-md overflow-hidden ring-4 ring-primary/10 flex items-center justify-center">
            <img src="/safebiteIcon.JPG" alt="SafeBite" className="h-12 w-12 object-contain" />
          </div>
        </div>
        
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2 text-slate-800">SafeBite</h1>
        <p className="text-center text-base text-slate-600 mb-6">
          Smart nutrition analysis for safer food choices
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <>
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-700 font-medium">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={!isLogin}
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
            </>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-700 font-medium">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-700 font-medium">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-12 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-14 text-lg font-semibold shadow-md hover:shadow-lg transition-all bg-blue-600 hover:bg-blue-700 text-white"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin h-5 w-5 border-2 border-t-transparent rounded-full mr-2"></div>
                {isLogin ? "Signing in..." : "Creating account..."}
              </div>
            ) : (
              <>{isLogin ? "Sign In" : "Create Account"}</>
            )}
          </Button>
        </form>


        <div className="mt-6 text-center">
          <span className="text-slate-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </span>{" "}
          <button
            type="button"
            className="text-blue-600 hover:text-blue-700 hover:underline font-medium ml-1"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
          {onBack && (
            <div className="mt-3">
              <button
                type="button"
                onClick={onBack}
                className="text-sm text-slate-500 hover:text-blue-600 transition-colors"
              >
                Continue without signing in
              </button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
