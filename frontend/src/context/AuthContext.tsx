import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type User = {
  email: string;
} | null;

type AuthContextValue = {
  user: User;
  login: (email: string, password: string) => void;
  logout: () => void;
  loading: boolean;
};

// default value must be real JS (erasableSyntaxOnly requirement)
const defaultValue: AuthContextValue = {
  user: null,
  login: () => { },
  logout: () => { },
  loading: true
};

export const AuthContext = createContext(defaultValue);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    console.log('Saved: ', JSON.parse(saved!));
    if (saved) setUser(JSON.parse(saved));
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // call the rest api
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    console.log(data);
    if (!res.ok) {
      throw new Error(data.message);
    }

    // save the user
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
