import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogIn } from "lucide-react";
import { useUser } from "@/lib/useUserStore";
import { toast } from "sonner";

const SignIn = () => {
  const navigate = useNavigate();
  const { signIn } = useUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter a name");
      return;
    }
    signIn(name.trim());
    toast.success("Signed in");
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="p-6 border-b-2 border-border flex items-center gap-3">
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
          <LogIn className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground leading-tight">SIGN IN</h1>
          <p className="text-muted-foreground text-sm">Save partners and view your bookings</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">NAME</label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Jamie"
            className="h-12 text-base"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-foreground mb-2">EMAIL</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-12 text-base"
          />
          <p className="text-xs text-muted-foreground mt-1">Optional, for reminders.</p>
        </div>

        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg h-12"
        >
          CONTINUE
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full h-12"
          onClick={() => navigate("/")}
        >
          Cancel
        </Button>
      </form>

      <BottomNav />
    </div>
  );
};

export default SignIn;
