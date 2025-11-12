import React, { useState, lazy, Suspense } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { 
  BookOpen, 
  Video, 
  Calendar as CalendarIcon,
  Bell,
  Trophy,
  Users,
  BarChart3,
  Clock,
  Award,
  Star,
  CheckCircle,
  Plus,
  MessageSquare,
  Brain,
  Target,
  TrendingUp,
  LogOut,
  User,
  Settings,
  Library,
  FileText,
  Eye,
  Edit,
  Menu,
  Activity,
  Zap,
  GraduationCap,
  Home,
  HelpCircle,
  Gamepad2
} from 'lucide-react';

import { useAuth } from '../App';
import { ErrorBoundary } from './error-boundary';

// Import lightweight components directly
import { SimpleCourses } from './simple-courses';
import { EnhancedDashboardSections } from './enhanced-dashboard-sections';

// Lazy load heavy components
const AITutor = lazy(() => import('./ai-tutor').then(module => ({ default: module.AITutor })));
const Achievements = lazy(() => import('./achievements').then(module => ({ default: module.Achievements })));
const EnhancedCalendar = lazy(() => import('./enhanced-calendar').then(module => ({ default: module.EnhancedCalendar })));
const EnhancedLibrary = lazy(() => import('./enhanced-library').then(module => ({ default: module.EnhancedLibrary })));
const AssignmentSystem = lazy(() => import('./assignment-system').then(module => ({ default: module.AssignmentSystem })));
const EnhancedTestSystem = lazy(() => import('./enhanced-test-system').then(module => ({ default: module.EnhancedTestSystem })));
const LiveClasses = lazy(() => import('./live-classes').then(module => ({ default: module.LiveClasses })));
const AttendanceManagement = lazy(() => import('./attendance-management').then(module => ({ default: module.AttendanceManagement })));
const GamesHub = lazy(() => import('./games-hub').then(module => ({ default: module.GamesHub })));
const AnalyticsDashboard = lazy(() => import('./analytics-dashboard').then(module => ({ default: module.AnalyticsDashboard })));
const UserManagement = lazy(() => import('./user-management').then(module => ({ default: module.UserManagement })));
const AnnouncementsSystem = lazy(() => import('./announcements-system').then(module => ({ default: module.AnnouncementsSystem })));
const UserProfile = lazy(() => import('./user-profile').then(module => ({ default: module.UserProfile })));
const SettingsPanel = lazy(() => import('./settings-panel').then(module => ({ default: module.SettingsPanel })));

import exampleStudentBanner from 'figma:asset/1363af48a1165a0a51d22a5da88904597f92ad44.png';
import exampleTeacherBanner from 'figma:asset/50d022a2c43e8c1a09ab4906e772d3300847e826.png';
import exampleAdminBanner from 'figma:asset/60a21214599887f2547ac0c34575aacb8128dd61.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OptimizedLMSDashboardProps {
  userRole: 'student' | 'teacher' | 'admin';
  userId: string;
  userName: string;
}

// Loading component
const ComponentLoader = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

export function OptimizedLMSDashboard({ userRole, userId, userName }: OptimizedLMSDashboardProps) {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [courseCreationMode, setCourseCreationMode] = useState<{ mode: 'create' | 'edit'; courseId?: number } | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  // Mock data - simplified
  const dashboardStats = {
    student: { enrolledCourses: 3, averageScore: 87, studyHours: 24, rank: 12 },
    teacher: { coursesTeaching: 4, totalStudents: 156, avgProgress: 78, avgScore: 85 },
    admin: { totalUsers: 2847, activeCourses: 156, platformRevenue: 89247, systemHealth: 99.8 }
  };

  const currentStats = dashboardStats[userRole];

  const NavigationItem = ({ icon, label, value, active, onClick, badge }: any) => (
    <Button
      variant={active ? 'default' : 'ghost'}
      className={`w-full justify-start ${sidebarCollapsed ? 'px-2' : ''}`}
      onClick={onClick}
    >
      {icon}
      {!sidebarCollapsed && (
        <div className="flex items-center justify-between w-full ml-2">
          <span>{label}</span>
          {badge && <Badge variant="secondary" className="text-xs">{badge}</Badge>}
        </div>
      )}
    </Button>
  );

  const DashboardBanner = () => {
    const bannerProps = {
      student: {
        title: `Welcome back, ${userName}!`,
        subtitle: 'Continue your learning journey. You\'re doing great!',
        actions: [
          { icon: MessageSquare, label: 'AI Tutor', onClick: () => setActiveTab('ai-tutor') },
          { icon: Award, label: 'Take Test', onClick: () => setActiveTab('tests') },
          { icon: Library, label: 'Browse Library', onClick: () => setActiveTab('library') },
          { icon: FileText, label: 'View Assignments', onClick: () => setActiveTab('assignments') }
        ],
        image: exampleStudentBanner
      },
      teacher: {
        title: `Welcome back, ${userName}!`,
        subtitle: 'Manage your courses and track student progress effectively.',
        actions: [
          { icon: Plus, label: 'Create Course', onClick: () => setCourseCreationMode({ mode: 'create' }) },
          { icon: FileText, label: 'Create Assignment', onClick: () => setActiveTab('assignments') },
          { icon: HelpCircle, label: 'Create Test', onClick: () => setActiveTab('tests') },
          { icon: Video, label: 'Start Class', onClick: () => setActiveTab('live-classes') }
        ],
        image: exampleTeacherBanner
      },
      admin: {
        title: `Welcome back, ${userName}!`,
        subtitle: 'Monitor platform performance and manage all system operations.',
        actions: [
          { icon: Users, label: 'Manage Users', onClick: () => setActiveTab('user-management') },
          { icon: BarChart3, label: 'View Analytics', onClick: () => setActiveTab('analytics') },
          { icon: Bell, label: 'Send Notice', onClick: () => setActiveTab('announcements') }
        ],
        image: exampleAdminBanner
      }
    };

    const banner = bannerProps[userRole];

    return (
      <div className="relative overflow-hidden rounded-lg mb-6">
        <ImageWithFallback 
          src={banner.image} 
          alt={`${userRole} banner`}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent">
          <div className="p-6 text-white h-full flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-2">{banner.title}</h2>
            <p className="text-white/90 mb-4">{banner.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              {banner.actions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                  onClick={action.onClick}
                >
                  <action.icon className="h-4 w-4 mr-2" />
                  {action.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const SimpleDashboard = () => (
    <div className="space-y-6">
      <DashboardBanner />
      
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {userRole === 'student' && (
          <>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Courses</p>
                    <p className="text-2xl font-bold">{currentStats.enrolledCourses}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Target className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Score</p>
                    <p className="text-2xl font-bold">{currentStats.averageScore}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Study Hours</p>
                    <p className="text-2xl font-bold">{currentStats.studyHours}h</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Trophy className="h-8 w-8 text-yellow-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Rank</p>
                    <p className="text-2xl font-bold">#{currentStats.rank}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
        
        {userRole === 'teacher' && (
          <>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">My Courses</p>
                    <p className="text-2xl font-bold">{currentStats.coursesTeaching}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Students</p>
                    <p className="text-2xl font-bold">{currentStats.totalStudents}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Progress</p>
                    <p className="text-2xl font-bold">{currentStats.avgProgress}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Award className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Score</p>
                    <p className="text-2xl font-bold">{currentStats.avgScore}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
        
        {userRole === 'admin' && (
          <>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Users</p>
                    <p className="text-2xl font-bold">{currentStats.totalUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Courses</p>
                    <p className="text-2xl font-bold">{currentStats.activeCourses}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Revenue</p>
                    <p className="text-2xl font-bold">${currentStats.platformRevenue}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Activity className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Health</p>
                    <p className="text-2xl font-bold">{currentStats.systemHealth}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Enhanced Dashboard Sections */}
      <EnhancedDashboardSections userRole={userRole} />
    </div>
  );

  const getMainContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <SimpleDashboard />;
      case 'courses':
        return <SimpleCourses userRole={userRole} />;
      case 'ai-tutor':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <AITutor />
            </Suspense>
          </ErrorBoundary>
        );
      case 'achievements':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <Achievements />
            </Suspense>
          </ErrorBoundary>
        );
      case 'calendar':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <EnhancedCalendar />
            </Suspense>
          </ErrorBoundary>
        );
      case 'library':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <EnhancedLibrary />
            </Suspense>
          </ErrorBoundary>
        );
      case 'assignments':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <AssignmentSystem userRole={userRole} />
            </Suspense>
          </ErrorBoundary>
        );
      case 'tests':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <EnhancedTestSystem userRole={userRole} />
            </Suspense>
          </ErrorBoundary>
        );
      case 'live-classes':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <LiveClasses userRole={userRole} />
            </Suspense>
          </ErrorBoundary>
        );
      case 'attendance':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <AttendanceManagement userRole={userRole} />
            </Suspense>
          </ErrorBoundary>
        );
      case 'games':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <GamesHub />
            </Suspense>
          </ErrorBoundary>
        );
      case 'analytics':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <AnalyticsDashboard userRole={userRole} />
            </Suspense>
          </ErrorBoundary>
        );
      case 'students':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <UserManagement userType="student" onSelectStudent={setSelectedStudent} />
            </Suspense>
          </ErrorBoundary>
        );
      case 'user-management':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <UserManagement userType="all" />
            </Suspense>
          </ErrorBoundary>
        );
      case 'announcements':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <AnnouncementsSystem userRole={userRole} />
            </Suspense>
          </ErrorBoundary>
        );
      case 'profile':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <UserProfile userRole={userRole} userId={userId} userName={userName} />
            </Suspense>
          </ErrorBoundary>
        );
      case 'settings':
        return (
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <SettingsPanel userRole={userRole} />
            </Suspense>
          </ErrorBoundary>
        );
      default:
        return <SimpleDashboard />;
    }
  };

  // Navigation items based on user role
  const getNavigationItems = () => {
    const baseItems = [
      { icon: <Home className="h-4 w-4" />, label: 'Dashboard', value: 'dashboard' },
      { icon: <BookOpen className="h-4 w-4" />, label: 'Courses', value: 'courses' }
    ];

    if (userRole === 'student') {
      return [
        ...baseItems,
        { icon: <FileText className="h-4 w-4" />, label: 'Assignments', value: 'assignments' },
        { icon: <HelpCircle className="h-4 w-4" />, label: 'Tests', value: 'tests' },
        { icon: <CalendarIcon className="h-4 w-4" />, label: 'Calendar', value: 'calendar' },
        { icon: <Clock className="h-4 w-4" />, label: 'Attendance', value: 'attendance' },
        { icon: <Library className="h-4 w-4" />, label: 'Library', value: 'library' },
        { icon: <Brain className="h-4 w-4" />, label: 'AI Tutor', value: 'ai-tutor' },
        { icon: <Trophy className="h-4 w-4" />, label: 'Achievements', value: 'achievements' },
        { icon: <Gamepad2 className="h-4 w-4" />, label: 'Games', value: 'games' },
        { icon: <Video className="h-4 w-4" />, label: 'Live Classes', value: 'live-classes' },
        { icon: <BarChart3 className="h-4 w-4" />, label: 'Analytics', value: 'analytics' },
        { icon: <User className="h-4 w-4" />, label: 'Profile', value: 'profile' },
        { icon: <Settings className="h-4 w-4" />, label: 'Settings', value: 'settings' }
      ];
    } else if (userRole === 'teacher') {
      return [
        ...baseItems,
        { icon: <FileText className="h-4 w-4" />, label: 'Assignments', value: 'assignments' },
        { icon: <HelpCircle className="h-4 w-4" />, label: 'Tests', value: 'tests' },
        { icon: <Video className="h-4 w-4" />, label: 'Live Classes', value: 'live-classes' },
        { icon: <CalendarIcon className="h-4 w-4" />, label: 'Calendar', value: 'calendar' },
        { icon: <Users className="h-4 w-4" />, label: 'Students', value: 'students' },
        { icon: <Clock className="h-4 w-4" />, label: 'Attendance', value: 'attendance' },
        { icon: <BarChart3 className="h-4 w-4" />, label: 'Analytics', value: 'analytics' },
        { icon: <Bell className="h-4 w-4" />, label: 'Announcements', value: 'announcements' },
        { icon: <User className="h-4 w-4" />, label: 'Profile', value: 'profile' },
        { icon: <Settings className="h-4 w-4" />, label: 'Settings', value: 'settings' }
      ];
    } else { // admin
      return [
        ...baseItems,
        { icon: <Users className="h-4 w-4" />, label: 'User Management', value: 'user-management' },
        { icon: <Clock className="h-4 w-4" />, label: 'Attendance', value: 'attendance' },
        { icon: <BarChart3 className="h-4 w-4" />, label: 'Analytics', value: 'analytics' },
        { icon: <Bell className="h-4 w-4" />, label: 'Announcements', value: 'announcements' },
        { icon: <User className="h-4 w-4" />, label: 'Profile', value: 'profile' },
        { icon: <Settings className="h-4 w-4" />, label: 'Settings', value: 'settings' }
      ];
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`bg-white border-r transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'}`}>
        <div className="p-4">
          <div className="flex items-center gap-3">
            {!sidebarCollapsed && (
              <>
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-xl">Saras Edu Hub</span>
              </>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="ml-auto"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="px-2 space-y-1">
          {getNavigationItems().map((item) => (
            <NavigationItem
              key={item.value}
              icon={item.icon}
              label={item.label}
              value={item.value}
              active={activeTab === item.value}
              onClick={() => setActiveTab(item.value)}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-semibold capitalize">{activeTab}</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>
                    {userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <p className="font-medium">{userName}</p>
                  <p className="text-sm text-muted-foreground capitalize">{userRole}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6">
          <ErrorBoundary>
            {getMainContent()}
          </ErrorBoundary>
        </div>
      </div>
    </div>
  );
}