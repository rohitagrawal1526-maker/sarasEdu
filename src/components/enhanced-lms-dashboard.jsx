import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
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
  Play,
  Download,
  Upload,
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
  Search,
  Filter,
  Menu,
  Camera,
  PieChart,
  Activity,
  Zap,
  Globe,
  Shield,
  AlertTriangle,
  DollarSign,
  Server,
  UserCheck,
  UserPlus,
  Mail,
  Phone,
  GraduationCap,
  Bookmark,
  Home,
  ArrowRight,
  HelpCircle
} from 'lucide-react';

// Import all new components
import { AITutor } from './ai-tutor';
import { Achievements } from './achievements';
import { CourseDetail } from './course-detail';
import { EnhancedCalendar } from './enhanced-calendar';
import { EnhancedLibrary } from './enhanced-library';
import { CourseCreation } from './course-creation';
import { StudentDetails } from './student-details';

// Import existing components  
import { AssignmentSystem } from './assignment-system';
import { TestSystem } from './test-system';
import { AdvancedCalendar } from './advanced-calendar';
import { LibrarySystem } from './library-system';
import { UserProfile } from './user-profile';
import { AdminManagement } from './admin-management';
import { LiveClasses } from './live-classes';
import { AttendanceSystem } from './attendance-system';
import { AnalyticsDashboard } from './analytics-dashboard';
import { SettingsPanel } from './settings-panel';
import { AnnouncementsSystem } from './announcements-system';
import { UserManagement } from './user-management';

import exampleStudentBanner from 'figma:asset/1363af48a1165a0a51d22a5da88904597f92ad44.png';
import exampleTeacherBanner from 'figma:asset/50d022a2c43e8c1a09ab4906e772d3300847e826.png';
import exampleAdminBanner from 'figma:asset/60a21214599887f2547ac0c34575aacb8128dd61.png';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useAuth } from '../App';

interface EnhancedLMSDashboardProps {
  userRole: 'student' | 'teacher' | 'admin';
  userId: string;
  userName: string;
}

export function EnhancedLMSDashboard({ userRole, userId, userName }: EnhancedLMSDashboardProps) {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [courseCreationMode, setCourseCreationMode] = useState<{ mode: 'create' | 'edit'; courseId?: number } | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  // Mock data for enhanced features
  const dashboardStats = {
    student: {
      enrolledCourses: 3,
      averageScore: 87,
      studyHours: 24,
      rank: 12,
      completedLectures: 45,
      totalLectures: 60,
      assignments: { pending: 3, submitted: 15, graded: 8 },
      tests: { upcoming: 2, completed: 5 }
    },
    teacher: {
      coursesTeaching: 4,
      totalStudents: 156,
      avgProgress: 78,
      avgScore: 85,
      studyTime: 120,
      materialsUploaded: 28
    },
    admin: {
      totalUsers: 2847,
      students: 2456,
      teachers: 89,
      admins: 5,
      activeCourses: 156,
      platformRevenue: 89247,
      systemHealth: 99.8,
      systemUptime: 99.8
    }
  };

  const currentStats = dashboardStats[userRole];

  const courses = [
    {
      id: 1,
      title: 'Advanced Mathematics',
      instructor: 'Dr. Sarah Johnson',
      progress: 75,
      lecturesCompleted: 12,
      totalLectures: 16,
      nextLecture: 'Calculus Integration',
      weeks: '16 weeks',
      rating: 4.8,
      enrolled: 245,
      price: 299,
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=300&h=200&fit=crop',
      status: 'active'
    },
    {
      id: 2,
      title: 'Physics Fundamentals',
      instructor: 'Prof. Michael Chen',
      progress: 60,
      lecturesCompleted: 8,
      totalLectures: 14,
      nextLecture: 'Thermodynamics',
      weeks: '12 weeks',
      rating: 4.6,
      enrolled: 189,
      price: 249,
      image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=300&h=200&fit=crop',
      status: 'active'
    },
    {
      id: 3,
      title: 'Computer Science Basics',
      instructor: 'Dr. Emily Davis',
      progress: 90,
      lecturesCompleted: 18,
      totalLectures: 20,
      nextLecture: 'Final Project',
      weeks: '14 weeks',
      rating: 4.9,
      enrolled: 312,
      price: 199,
      image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&h=200&fit=crop',
      status: 'active'
    }
  ];

  const upcomingClasses = [
    {
      id: 1,
      title: 'Advanced Mathematics',
      time: 'Today 2:00 PM',
      instructor: 'Dr. Sarah Johnson',
      meetingId: 'meet-123',
      zoomLink: 'https://zoom.us/j/1234567890',
      password: 'math123',
      status: 'live'
    },
    {
      id: 2,
      title: 'Physics Lab',
      time: 'Tomorrow 10:00 AM',
      instructor: 'Prof. Michael Chen',
      meetingId: 'meet-456',
      zoomLink: 'https://zoom.us/j/0987654321',
      password: 'physics456',
      status: 'scheduled'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      action: 'Completed assignment',
      subject: 'Mathematics',
      time: '2 hours ago',
      icon: CheckCircle,
      color: 'text-green-500'
    },
    {
      id: 2,
      action: 'Joined live class',
      subject: 'Physics',
      time: '1 day ago',
      icon: Video,
      color: 'text-blue-500'
    },
    {
      id: 3,
      action: 'Downloaded notes',
      subject: 'Computer Science',
      time: '2 days ago',
      icon: Download,
      color: 'text-purple-500'
    }
  ];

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
          { icon: Upload, label: 'Upload Material', onClick: () => setActiveTab('courses') }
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

  const StudentDashboard = () => (
    <div className="space-y-6">
      <DashboardBanner />

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Enrolled Courses</p>
                <p className="text-2xl font-bold">{currentStats.enrolledCourses}</p>
                <p className="text-xs text-muted-foreground">2 in progress, 1 completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Target className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Average Score</p>
                <p className="text-2xl font-bold">{currentStats.averageScore}%</p>
                <p className="text-xs text-green-600">+2% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Clock className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Study Hours</p>
                <p className="text-2xl font-bold">{currentStats.studyHours}h</p>
                <p className="text-xs text-muted-foreground">This week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rank</p>
                <p className="text-2xl font-bold">#{currentStats.rank}</p>
                <p className="text-xs text-muted-foreground">In your batch</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Classes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="h-5 w-5" />
              Upcoming Classes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingClasses.map((classItem) => (
              <div key={classItem.id} className="flex items-center justify-between p-3 border rounded">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{classItem.title}</h4>
                  <p className="text-xs text-muted-foreground">{classItem.time}</p>
                  <p className="text-xs text-muted-foreground">{classItem.instructor}</p>
                </div>
                <div className="flex gap-2">
                  <Badge variant={classItem.status === 'live' ? 'destructive' : 'outline'}>
                    {classItem.status === 'live' ? 'LIVE' : 'Scheduled'}
                  </Badge>
                  <Button size="sm">
                    <Video className="h-3 w-3 mr-1" />
                    {classItem.status === 'live' ? 'Join' : 'Schedule'}
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 p-3 border rounded">
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
                <div className="flex-1">
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.subject} • {activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Study Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Study Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Weekly Goal</span>
                <span>18/25 hours</span>
              </div>
              <Progress value={72} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Course Completion</span>
                <span>75%</span>
              </div>
              <Progress value={75} />
            </div>
            <Button className="w-full" size="sm">
              View Detailed Analytics
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const TeacherDashboard = () => (
    <div className="space-y-6">
      <DashboardBanner />

      {/* Enhanced Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">My Courses</p>
                <p className="text-2xl font-bold">{currentStats.coursesTeaching}</p>
                <p className="text-xs text-muted-foreground">All active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Users className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{currentStats.totalStudents}</p>
                <p className="text-xs text-green-600">+8 new this week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Progress</p>
                <p className="text-2xl font-bold">{currentStats.avgProgress}%</p>
                <p className="text-xs text-muted-foreground">Student progress</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Award className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Score</p>
                <p className="text-2xl font-bold">{currentStats.avgScore}%</p>
                <p className="text-xs text-green-600">Excellent results</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Courses */}
        <Card>
          <CardHeader>
            <CardTitle>My Courses</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {courses.slice(0, 2).map((course) => (
              <div key={course.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">{course.title}</h4>
                  <Badge variant="outline">{course.enrolled} students</Badge>
                </div>
                <Progress value={course.progress} className="mb-2" />
                <div className="flex justify-between gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setCourseCreationMode({ mode: 'edit', courseId: course.id })}
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm">
                    <Video className="h-3 w-3 mr-1" />
                    Join Class
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { time: '10:00 AM', subject: 'Advanced Mathematics', type: 'Live Class', students: 45 },
              { time: '2:00 PM', subject: 'Physics Lab', type: 'Practical', students: 30 },
              { time: '4:00 PM', subject: 'Office Hours', type: 'Support', students: 15 }
            ].map((schedule, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <p className="font-medium text-sm">{schedule.time}</p>
                  <p className="text-xs text-muted-foreground">{schedule.subject}</p>
                  <Badge variant="outline" className="text-xs">{schedule.type}</Badge>
                </div>
                <div className="text-right">
                  <p className="text-sm">{schedule.students} students</p>
                  <Button size="sm" className="mt-1">Start</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const AdminDashboard = () => (
    <div className="space-y-6">
      <DashboardBanner />

      {/* Enhanced Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold">{currentStats.totalUsers.toLocaleString()}</p>
                <p className="text-xs text-green-600">+12% from last month</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Courses</p>
                <p className="text-2xl font-bold">{currentStats.activeCourses}</p>
                <p className="text-xs text-muted-foreground">+8 new this week</p>
              </div>
              <BookOpen className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Platform Revenue</p>
                <p className="text-2xl font-bold">${currentStats.platformRevenue.toLocaleString()}</p>
                <p className="text-xs text-green-600">+15% from last month</p>
              </div>
              <DollarSign className="h-8 w-8 text-emerald-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">System Health</p>
                <p className="text-2xl font-bold">{currentStats.systemHealth}%</p>
                <p className="text-xs text-muted-foreground">Uptime this month</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Platform Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Platform Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { action: '25 new students registered', time: '2 hours ago', icon: UserPlus, color: 'text-green-500' },
              { action: 'Physics 101 course published', time: '4 hours ago', icon: BookOpen, color: 'text-blue-500' },
              { action: 'Dr. Smith added as teacher', time: '1 day ago', icon: UserCheck, color: 'text-purple-500' },
              { action: 'System backup completed', time: '2 days ago', icon: Server, color: 'text-gray-500' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 border rounded">
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
                <div className="flex-1">
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>System Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { alert: 'High server load detected', severity: 'medium', time: '1 hour ago' },
              { alert: 'Backup process delayed', severity: 'low', time: '3 hours ago' },
              { alert: 'Security scan completed', severity: 'info', time: '1 day ago' }
            ].map((alert, index) => (
              <div key={index} className="flex items-center gap-3 p-3 border rounded">
                <AlertTriangle className={`h-4 w-4 ${
                  alert.severity === 'high' ? 'text-red-500' :
                  alert.severity === 'medium' ? 'text-yellow-500' :
                  alert.severity === 'low' ? 'text-orange-500' : 'text-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="font-medium text-sm">{alert.alert}</p>
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                </div>
                <Badge variant={alert.severity === 'high' ? 'destructive' : 'outline'}>
                  {alert.severity}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const CoursesContent = () => {
    if (selectedCourse) {
      return (
        <CourseDetail
          courseId={selectedCourse}
          onBack={() => setSelectedCourse(null)}
        />
      );
    }

    if (courseCreationMode) {
      return (
        <CourseCreation
          courseId={courseCreationMode.courseId}
          mode={courseCreationMode.mode}
          onBack={() => setCourseCreationMode(null)}
          onSave={(data) => {
            console.log('Saving course:', data);
            setCourseCreationMode(null);
          }}
        />
      );
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">
            {userRole === 'student' ? 'My Courses' : userRole === 'admin' ? 'All Courses' : 'Course Management'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            {userRole === 'teacher' && (
              <Button onClick={() => setCourseCreationMode({ mode: 'create' })}>
                <Plus className="h-4 w-4 mr-2" />
                Create Course
              </Button>
            )}
          </div>
        </div>

        {userRole !== 'admin' && (
          <Tabs defaultValue="enrolled" className="w-full">
            <TabsList>
              <TabsTrigger value="enrolled">
                {userRole === 'student' ? 'Enrolled Courses' : 'My Courses'}
              </TabsTrigger>
              <TabsTrigger value="available">
                {userRole === 'student' ? 'Available Courses' : 'All Courses'}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="enrolled" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <Card key={course.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="aspect-video relative">
                      <ImageWithFallback 
                        src={course.image} 
                        alt={course.title}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge variant="secondary">{course.rating}★</Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <h3 className="font-semibold text-lg">{course.title}</h3>
                          <p className="text-sm text-muted-foreground">{course.instructor}</p>
                        </div>
                        
                        {userRole === 'student' ? (
                          <>
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span>Progress</span>
                                <span>{course.progress}%</span>
                              </div>
                              <Progress value={course.progress} />
                            </div>
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                className="flex-1"
                                onClick={() => setSelectedCourse(course.id)}
                              >
                                Continue Learning
                              </Button>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex items-center justify-between">
                              <Badge variant="outline">{course.enrolled} students</Badge>
                              <span className="font-medium">${course.price}</span>
                            </div>
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => setCourseCreationMode({ mode: 'edit', courseId: course.id })}
                              >
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button size="sm" className="flex-1">
                                <Eye className="h-3 w-3 mr-1" />
                                Manage
                              </Button>
                            </div>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="available" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <Card key={course.id} className="hover:shadow-lg transition-shadow">
                    <div className="aspect-video relative">
                      <ImageWithFallback 
                        src={course.image} 
                        alt={course.title}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge variant="secondary">{course.rating}★</Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <h3 className="font-semibold text-lg">{course.title}</h3>
                          <p className="text-sm text-muted-foreground">{course.instructor}</p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{course.enrolled} students</Badge>
                          <span className="font-bold text-lg">${course.price}</span>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1">
                            Preview
                          </Button>
                          <Button size="sm" className="flex-1">
                            {userRole === 'student' ? 'Enroll' : 'View Details'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        )}

        {userRole === 'admin' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <div className="aspect-video relative">
                  <ImageWithFallback 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary">{course.rating}★</Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg">{course.title}</h3>
                      <p className="text-sm text-muted-foreground">{course.instructor}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{course.enrolled} students</Badge>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <Input 
                          type="number" 
                          value={course.price} 
                          className="w-20 h-8 text-sm"
                        />
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="destructive">
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  };

  const getMainContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return userRole === 'student' ? <StudentDashboard /> :
               userRole === 'teacher' ? <TeacherDashboard /> : <AdminDashboard />;
      case 'courses':
        return <CoursesContent />;
      case 'assignments':
        return <AssignmentSystem userRole={userRole} />;
      case 'tests':
        return <TestSystem userRole={userRole} />;
      case 'calendar':
        return <EnhancedCalendar />;
      case 'library':
        return userRole === 'student' ? <EnhancedLibrary /> : <LibrarySystem />;
      case 'ai-tutor':
        return <AITutor />;
      case 'achievements':
        return <Achievements />;
      case 'live-classes':
        return <LiveClasses userRole={userRole} />;
      case 'attendance':
        return <AttendanceSystem userRole={userRole} />;
      case 'analytics':
        return <AnalyticsDashboard userRole={userRole} />;
      case 'students':
        return selectedStudent ? (
          <StudentDetails studentId={selectedStudent} onBack={() => setSelectedStudent(null)} />
        ) : (
          <UserManagement userType="student" onSelectStudent={setSelectedStudent} />
        );
      case 'user-management':
        return <UserManagement userType="all" />;
      case 'announcements':
        return <AnnouncementsSystem userRole={userRole} />;
      case 'profile':
        return <UserProfile />;
      case 'settings':
        return <SettingsPanel userRole={userRole} />;
      default:
        return <div>Content not found</div>;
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
        { icon: <FileText className="h-4 w-4" />, label: 'Assignments', value: 'assignments', badge: currentStats.assignments.pending },
        { icon: <HelpCircle className="h-4 w-4" />, label: 'Tests & Grades', value: 'tests', badge: currentStats.tests.upcoming },
        { icon: <CalendarIcon className="h-4 w-4" />, label: 'Calendar', value: 'calendar' },
        { icon: <Library className="h-4 w-4" />, label: 'Library', value: 'library' },
        { icon: <Brain className="h-4 w-4" />, label: 'AI Tutor', value: 'ai-tutor' },
        { icon: <Trophy className="h-4 w-4" />, label: 'Achievements', value: 'achievements' },
        { icon: <Video className="h-4 w-4" />, label: 'Live Classes', value: 'live-classes' },
        { icon: <BarChart3 className="h-4 w-4" />, label: 'Analytics', value: 'analytics' },
        { icon: <User className="h-4 w-4" />, label: 'Profile', value: 'profile' },
        { icon: <Settings className="h-4 w-4" />, label: 'Settings', value: 'settings' }
      ];
    } else if (userRole === 'teacher') {
      return [
        ...baseItems,
        { icon: <FileText className="h-4 w-4" />, label: 'Assignments', value: 'assignments' },
        { icon: <HelpCircle className="h-4 w-4" />, label: 'Tests & Grades', value: 'tests' },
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
              badge={item.badge}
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
          {getMainContent()}
        </div>
      </div>
    </div>
  );
}