import { mockUser } from "@/data/mockUser";
import { useState, createContext, useContext, ReactNode } from "react";

interface ProfileContextType {
  userProfile: typeof mockUser;
  updateProfile: (updates: any) => void;
}

const ProfileContext = createContext<ProfileContextType | null>(null);

export default function ProfileProvider({ children }: { children: ReactNode }) {
  const [userProfile, setUserProfile] = useState(mockUser);

  const updateProfile = (updates: any) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));
  };

  return (
    <ProfileContext.Provider value={{ userProfile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error("useProfile must be used within JobProvider");
  }
  return context;
}
