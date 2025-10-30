import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { AuthPage } from "@/components/AuthPage";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | undefined>(undefined);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user ?? undefined);
    };
    fetchUser();
  }, [location.pathname]);

  const handleSignIn = () => setShowAuth(true);
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(undefined);
  };

  if (showAuth) {
    return (
      <AuthPage onBack={() => setShowAuth(false)} />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <SiteHeader user={user} onSignIn={handleSignIn} onSignOut={handleSignOut} />
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-4 text-xl text-gray-600">Oops! Page not found</p>
          <a href="/" className="text-blue-500 underline hover:text-blue-700">
            Return to Home
          </a>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="py-4 text-center text-sm text-gray-500">
        <p>© 2025 SafeBite. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default NotFound;
