import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Upload } from "lucide-react";
import { toast } from "sonner";

const AddPartner = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    bio: "",
    hourlyRate: "",
    dailyRate: "",
    availability: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.location || !formData.hourlyRate) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success(
      "Profile submitted! We'll review and activate your account soon."
    );
    setTimeout(() => navigate("/"), 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="p-6 border-b-2 border-border sticky top-0 bg-background z-10">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-card rounded-full flex items-center justify-center border-2 border-border"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-3xl font-bold text-foreground">
            BECOME A PARTNER
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">
            PROFILE PHOTO *
          </label>
          <div className="w-full h-48 bg-muted/50 rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors">
            <Upload className="w-12 h-12 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">Tap to upload photo</p>
          </div>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">
            YOUR NAME *
          </label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
            className="h-12 text-base"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">
            LOCATION *
          </label>
          <Input
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
            placeholder="City, Region (e.g. London, UK)"
            className="h-12 text-base"
          />
        </div>

        {/* Bio */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">
            BIO
          </label>
          <Textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            placeholder="Tell potential training partners about your experience..."
            className="min-h-32 text-base"
          />
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-foreground mb-2">
              HOURLY RATE *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                £
              </span>
              <Input
                type="number"
                value={formData.hourlyRate}
                onChange={(e) =>
                  setFormData({ ...formData, hourlyRate: e.target.value })
                }
                placeholder="60"
                className="h-12 text-base pl-7"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">
              DAILY RATE
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                £
              </span>
              <Input
                type="number"
                value={formData.dailyRate}
                onChange={(e) =>
                  setFormData({ ...formData, dailyRate: e.target.value })
                }
                placeholder="360"
                className="h-12 text-base pl-7"
              />
            </div>
          </div>
        </div>

        {/* Availability */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-2">
            AVAILABILITY
          </label>
          <Input
            value={formData.availability}
            onChange={(e) =>
              setFormData({ ...formData, availability: e.target.value })
            }
            placeholder="e.g. Mon-Fri, 6am-8pm"
            className="h-12 text-base"
          />
        </div>

        {/* Activities Section */}
        <div>
          <label className="block text-sm font-bold text-foreground mb-3">
            ACTIVITIES YOU OFFER
          </label>
          <div className="bg-muted/50 rounded-2xl p-4 border-2 border-border">
            <p className="text-sm text-muted-foreground text-center">
              Activity selection coming soon
            </p>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg h-14"
          size="lg"
        >
          SUBMIT APPLICATION
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          * Required fields. We'll review your application within 24-48 hours.
        </p>
      </form>

      <BottomNav />
    </div>
  );
};

export default AddPartner;
