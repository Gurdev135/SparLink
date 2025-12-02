import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { LogIn, BookmarkCheck, CalendarClock, LogOut } from "lucide-react";
import { useUser } from "@/lib/useUserStore";
import { mockPartners } from "@/data/mockPartners";
import ActivityTag from "@/components/ActivityTag";
import { activityIcons } from "@/lib/activityIcons";

const Profile = () => {
  const navigate = useNavigate();
  const { user, signOut, toggleSave } = useUser();

  const savedPartners = useMemo(
    () => mockPartners.filter((p) => user.savedPartnerIds.includes(p.id)),
    [user.savedPartnerIds]
  );

  const bookedPartners = useMemo(
    () =>
      user.bookings
        .map((booking) => {
          const partner = mockPartners.find((p) => p.id === booking.partnerId);
          return partner
            ? { ...partner, sessionType: booking.sessionType }
            : null;
        })
        .filter(Boolean) as Array<(typeof mockPartners)[number] & { sessionType: string }>,
    [user.bookings]
  );

  if (!user.isSignedIn) {
    return (
      <div className="min-h-screen bg-background pb-24">
        <div className="p-6 pb-4 border-b-2 border-border">
          <h1 className="text-4xl font-bold text-foreground mb-2">PROFILE</h1>
        </div>

        <div className="flex items-center justify-center" style={{ height: "calc(100vh - 200px)" }}>
          <div className="text-center px-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-2">LOGIN REQUIRED</h2>
            <p className="text-muted-foreground mb-6">
              Sign in to view your saved partners and bookings
            </p>
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
              size="lg"
              onClick={() => navigate("/sign-in")}
            >
              SIGN IN
            </Button>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="p-6 pb-4 border-b-2 border-border flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Signed in as</p>
          <h1 className="text-3xl font-bold text-foreground">{user.name || "You"}</h1>
        </div>
        <Button variant="outline" size="sm" onClick={signOut}>
          <LogOut className="w-4 h-4 mr-2" />
          Sign out
        </Button>
      </div>

      <div className="p-6 space-y-8">
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <BookmarkCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Saved partners</h2>
              <p className="text-sm text-muted-foreground">Add people you like and book later</p>
            </div>
          </div>

          {savedPartners.length === 0 ? (
            <div className="bg-muted/50 border-2 border-border rounded-2xl p-4 text-center">
              <p className="text-muted-foreground mb-3">No saved partners yet</p>
              <Button onClick={() => navigate("/browse")} size="sm">
                Browse partners
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {savedPartners.map((partner) => (
                <div
                  key={partner.id}
                  className="flex items-center gap-4 bg-card border-2 border-border rounded-2xl p-3"
                >
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-lg font-bold text-foreground truncate">
                          {partner.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {partner.location}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleSave(partner.id)}
                      >
                        Remove
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {partner.activities.slice(0, 2).map((activity) => (
                        <ActivityTag
                          key={activity.id}
                          icon={activityIcons[activity.category]}
                          label={activity.name}
                          variant="small"
                        />
                      ))}
                    </div>
                  </div>
                  <Button size="sm" onClick={() => navigate(`/partner/${partner.id}`)}>
                    View
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <CalendarClock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Bookings</h2>
              <p className="text-sm text-muted-foreground">Sessions you confirmed</p>
            </div>
          </div>

          {bookedPartners.length === 0 ? (
            <div className="bg-muted/50 border-2 border-border rounded-2xl p-4 text-center">
              <p className="text-muted-foreground mb-3">No bookings yet</p>
              <Button onClick={() => navigate("/browse")} size="sm">
                Find a partner
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {bookedPartners.map((partner) => (
                <div
                  key={`${partner.id}-${partner.sessionType}-${partner.name}`}
                  className="flex items-center gap-4 bg-card border-2 border-border rounded-2xl p-3"
                >
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-bold text-foreground truncate">
                      {partner.name}
                    </p>
                    <p className="text-xs text-muted-foreground mb-1 truncate">
                      {partner.location}
                    </p>
                    <p className="text-sm text-foreground">
                      {partner.sessionType === "hourly" ? "1 hour session" : "Full day"}
                    </p>
                  </div>
                  <Button size="sm" onClick={() => navigate(`/partner/${partner.id}`)}>
                    View
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
