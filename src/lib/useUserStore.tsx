import { createContext, useContext, useEffect, useMemo, useState } from "react";

type SessionType = "hourly" | "daily";

type UserState = {
  isSignedIn: boolean;
  name: string;
  savedPartnerIds: string[];
  bookings: { partnerId: string; sessionType: SessionType }[];
};

type UserContextValue = {
  user: UserState;
  signIn: (name: string) => void;
  signOut: () => void;
  toggleSave: (partnerId: string) => void;
  addBooking: (partnerId: string, sessionType: SessionType) => void;
};

const STORAGE_KEY = "partner-up-user";

const defaultState: UserState = {
  isSignedIn: false,
  name: "",
  savedPartnerIds: [],
  bookings: [],
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

const loadState = (): UserState => {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
  } catch {
    return defaultState;
  }
};

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserState>(defaultState);

  useEffect(() => {
    setUser(loadState());
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }, [user]);

  const signIn = (name: string) => {
    setUser((prev) => ({
      ...prev,
      isSignedIn: true,
      name: name || "Guest",
    }));
  };

  const signOut = () => setUser(defaultState);

  const toggleSave = (partnerId: string) => {
    setUser((prev) => {
      const exists = prev.savedPartnerIds.includes(partnerId);
      return {
        ...prev,
        savedPartnerIds: exists
          ? prev.savedPartnerIds.filter((id) => id !== partnerId)
          : [...prev.savedPartnerIds, partnerId],
      };
    });
  };

  const addBooking = (partnerId: string, sessionType: SessionType) => {
    setUser((prev) => ({
      ...prev,
      bookings: [...prev.bookings, { partnerId, sessionType }],
      savedPartnerIds: prev.savedPartnerIds.includes(partnerId)
        ? prev.savedPartnerIds
        : [...prev.savedPartnerIds, partnerId],
    }));
  };

  const value = useMemo(
    () => ({ user, signIn, signOut, toggleSave, addBooking }),
    [user]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within a UserProvider");
  return ctx;
};
