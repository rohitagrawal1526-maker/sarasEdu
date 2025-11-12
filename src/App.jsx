import React, { useState, createContext, useContext } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { Progress } from './components/ui/progress';
import { 
  BookOpen, 
  Users, 
  BarChart3, 
  Settings, 
  MessageCircle, 
  Video, 
  FileText, 
  Calendar,
  Plus,
  Play,
  Clock,
  Award,
  Star,
  Search,
  Bell,
  Menu,
  Home,
  User,
  LogOut,
  Mail,
  Phone,
  Eye,
  EyeOff
} from 'lucide-react';
import { LoginScreen } from './components/login-screen';
import { OptimizedLMSDashboard } from './components/optimized-lms-dashboard';

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {'student' | 'teacher' | 'admin'} role
 * @property {string} [avatar]
 */

/**
 * @typedef {Object} AuthContextType
 * @property {User | null} user
 * @property {(email: string, password: string, role: string) => void} login
 * @property {() => void} logout
 * @property {(name: string, email: string, password: string, role: string) => void} register
 */

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default function App() {
  const [user, setUser] = useState(null);

  const login = (email, password, role) => {
    // Mock login - in real app this would call an API
    const mockUser = {
      id: '1',
      name: email.split('@')[0],
      email,
      role
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const register = (name, email, password, role) => {
    // Mock registration - in real app this would call an API
    const mockUser = {
      id: '1',
      name,
      email,
      role
    };
    setUser(mockUser);
  };

  const renderDashboard = () => {
    if (!user) return null;
    
    return (
      <OptimizedLMSDashboard 
        userRole={user.role} 
        userId={user.id}
        userName={user.name}
      />
    );
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      <div className="min-h-screen bg-background">
        {!user ? (
          <LoginScreen />
        ) : (
          renderDashboard()
        )}
      </div>
    </AuthContext.Provider>
  );
}