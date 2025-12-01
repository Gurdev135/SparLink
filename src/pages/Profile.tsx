import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";

const Profile = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="p-6 pb-4 border-b-2 border-border">
        <h1 className="text-4xl font-bold text-foreground mb-2">PROFILE</h1>
      </div>

      {/* Login Prompt */}
      <div className="flex items-center justify-center" style={{ height: "calc(100vh - 200px)" }}>
        <div className="text-center px-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-2">LOGIN REQUIRED</h2>
          <p className="text-muted-foreground mb-6">
            Sign in to view your profile and booking history
          </p>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
            size="lg"
          >
            SIGN IN
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
