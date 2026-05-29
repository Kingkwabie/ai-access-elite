import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "sonner";

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  plan: "Free" | "Basic" | "Pro" | "VIP Elite";
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: any) => Promise<void>;
  logout: () => void;
  updateSubscription: (plan: User["plan"]) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("kingkwabie_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, _password: string) => {
    // Mock login
    const mockUser: User = {
      id: "1",
      name: "John Doe",
      username: "johndoe",
      email: email,
      plan: "Free",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    };
    setUser(mockUser);
    localStorage.setItem("kingkwabie_user", JSON.stringify(mockUser));
    toast.success("Successfully logged in!");
  };

  const signup = async (data: any) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.fullName,
      username: data.username,
      email: data.email,
      plan: "Free",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.username}`,
    };
    setUser(newUser);
    localStorage.setItem("kingkwabie_user", JSON.stringify(newUser));
    toast.success("Account created successfully!");
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("kingkwabie_user");
    toast.info("Logged out safely.");
  };

  const updateSubscription = (plan: User["plan"]) => {
    if (user) {
      const updatedUser = { ...user, plan };
      setUser(updatedUser);
      localStorage.setItem("kingkwabie_user", JSON.stringify(updatedUser));
      toast.success(`Welcome to the ${plan} plan!`);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateSubscription }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};