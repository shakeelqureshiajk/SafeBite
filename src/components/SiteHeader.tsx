import { Link, useNavigate } from "react-router-dom";
import { User } from "@supabase/supabase-js";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface SiteHeaderProps {
  user?: User;
  onSignIn: () => void;
  onSignOut: () => void;
}

export const SiteHeader = ({ user, onSignIn, onSignOut }: SiteHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <img
            src="/safebiteIcon.JPG"
            alt="SafeBite Icon"
            className="h-8 w-8 rounded-full ring-2 ring-primary/20 object-cover"
          />
          <Link to="/" className="font-bold text-lg text-foreground hover:text-primary">
            SafeBite
          </Link>
        </div>

        {/* Center: Nav */}
        <nav className="hidden sm:flex items-center gap-1">
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground" onClick={() => navigate("/")}>Home</Button>
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground" onClick={() => navigate("/food-analysis")}>Food Analysis</Button>
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground" onClick={() => navigate("/meal-planner")}>Meal Planner</Button>
        </nav>

        {/* Right: Profile avatar */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="p-0 h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                {/* If you have user profile image, use it here */}
                <AvatarImage src={user?.user_metadata?.avatar_url} alt={user?.user_metadata?.name ?? user?.email ?? "Profile"} />
                <AvatarFallback>
                  {user ? (
                    user.user_metadata?.name ? 
                      user.user_metadata.name.split(' ').map(n => n[0]).join('').toUpperCase() :
                      (user.email?.[0]?.toUpperCase() ?? "SB")
                  ) : "SB"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              {user?.user_metadata?.name || user?.email || "Account"}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {user ? (
              <>
                <DropdownMenuItem onClick={() => navigate("/")}>Home</DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/food-analysis")}>Food Analysis</DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/meal-planner")}>Meal Planner</DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/profile")}>Profile</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onSignOut}>Sign Out</DropdownMenuItem>
              </>
            ) : (
              <>
                <DropdownMenuItem onClick={onSignIn}>Sign In</DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default SiteHeader;