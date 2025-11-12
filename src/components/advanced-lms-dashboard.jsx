import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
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
  Menu
} from 'lucide-react';
import { AssignmentSystem } from './assignment-system';
import { TestSystem } from './test-system';
import { AdvancedCalendar } from './advanced-calendar';
import { LibrarySystem } from './library-system';
import { UserProfile } from './user-profile';
import { AdminManagement } from './admin-management';

interface AdvancedLMSDashboardProps {
  userRole: 'student' | 'teacher' | 'admin';
  userId: string;
  userName: string;
}

export function AdvancedLMSDashboard({ userRole, userId, userName }: AdvancedLMSDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock data for dashboard
  const dashboardStats = {
    student: {
      activeCourses: 6,
      averageGrade: 'B+',
      attendance: 87,
      points: 2450,
      rank: 12,
      assignments: { pending: 3, submitted: 15, graded: 8 },
      tests: { upcoming: 2, completed: 5 }
    },
    teacher: {
      coursesTeaching: 4,
      totalStudents: 156,
      avgRating: 4.7,
      materialsUploaded: 28,
      testsCreated: 15,
      assignmentsGiven: 42
    },
    admin: {
      totalUsers: 2456,
      activeCourses: 89,
      systemUptime: 99.8,
      supportTickets: 124
    }
  };

  const currentStats = dashboardStats[userRole];

  const upcomingEvents = [
    { id: 1, title: 'Advanced Mathematics', time: 'Today 2:00 PM', type: 'live-class', color: 'bg-green-500' },
    { id: 2, title: 'Physics Mid-term', time: 'Tomorrow 10:00 AM', type: 'test', color: 'bg-red-500' },
    { id: 3, title: 'Chemistry Quiz', time: 'Friday 11:00 AM', type: 'quiz', color: 'bg-yellow-500' }
  ];

  const courses = [
    {
      id: 1,
      title: 'Advanced Mathematics',
      instructor: 'Dr. Sarah Johnson',
      progress: 75,
      nextClass: 'Today 2:00 PM',
      students: userRole === 'teacher' ? 45 : undefined
    },
    {
      id: 2,
      title: 'Physics Fundamentals',
      instructor: 'Prof. Michael Chen',
      progress: 60,
      nextClass: 'Tomorrow 10:00 AM',
      students: userRole === 'teacher' ? 38 : undefined
    }
  ];

  const NavigationItem = ({ icon, label, value, active, onClick }: any) => (
    <Button
      variant={active ? 'default' : 'ghost'}
      className={`w-full justify-start ${sidebarCollapsed ? 'px-2' : ''}`}
      onClick={onClick}
    >
      {icon}
      {!sidebarCollapsed && <span className="ml-2">{label}</span>}
    </Button>
  );

  const DashboardContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Welcome back, {userName}!</h2>
          <p className="text-muted-foreground">
            {userRole === 'student' && "Here's your learning progress"}
            {userRole === 'teacher' && "Here's your teaching overview"}
            {userRole === 'admin' && "Here's your system overview"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {userRole === 'student' && (
          <>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Active Courses</p>
                    <p className="text-2xl font-bold">{currentStats.activeCourses}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Average Grade</p>
                    <p className="text-2xl font-bold">{currentStats.averageGrade}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Attendance</p>
                    <p className="text-2xl font-bold">{currentStats.attendance}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Points</p>
                    <p className="text-2xl font-bold">{currentStats.points}</p>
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
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Courses Teaching</p>
                    <p className="text-2xl font-bold">{currentStats.coursesTeaching}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-2xl font-bold">{currentStats.totalStudents}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Rating</p>
                    <p className="text-2xl font-bold">{currentStats.avgRating}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Materials</p>
                    <p className="text-2xl font-bold">{currentStats.materialsUploaded}</p>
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
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Users</p>
                    <p className="text-2xl font-bold">{currentStats.totalUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Active Courses</p>
                    <p className="text-2xl font-bold">{currentStats.activeCourses}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">System Uptime</p>
                    <p className="text-2xl font-bold">{currentStats.systemUptime}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-yellow-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Support Tickets</p>
                    <p className="text-2xl font-bold">{currentStats.supportTickets}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Today's Schedule and Course Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>My Courses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {courses.map((course) => (
                <div key={course.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{course.title}</h4>
                    <Badge variant="outline">{course.instructor}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Next: {course.nextClass}</span>
                      {course.students && (
                        <span className="text-muted-foreground">{course.students} students</span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" className="flex-1">
                      <Video className="h-3 w-3 mr-1" />
                      Join Class
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                    {userRole === 'teacher' && (
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-center gap-3 p-3 border rounded">
                  <div className={`w-3 h-3 rounded-full ${event.color}`}></div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{event.title}</h4>
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {event.type.replace('-', ' ')}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {userRole === 'student' && (
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" onClick={() => setActiveTab('assignments')}>
                  <FileText className="h-4 w-4 mr-2" />
                  View Assignments ({currentStats.assignments?.pending} pending)
                </Button>
                <Button className="w-full justify-start" onClick={() => setActiveTab('tests')}>
                  <Award className="h-4 w-4 mr-2" />
                  Take Tests ({currentStats.tests?.upcoming} upcoming)
                </Button>
                <Button className="w-full justify-start" onClick={() => setActiveTab('library')}>
                  <Library className="h-4 w-4 mr-2" />
                  Browse Library
                </Button>
                <Button className="w-full justify-start" onClick={() => setActiveTab('ai-tutor')}>
                  <Brain className="h-4 w-4 mr-2" />
                  Ask AI Tutor
                </Button>
              </CardContent>
            </Card>
          )}

          {userRole === 'teacher' && (
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" onClick={() => setActiveTab('course-management')}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Course
                </Button>
                <Button className="w-full justify-start" onClick={() => setActiveTab('assignments')}>
                  <FileText className="h-4 w-4 mr-2" />
                  Create Assignment
                </Button>
                <Button className="w-full justify-start" onClick={() => setActiveTab('tests')}>
                  <Award className="h-4 w-4 mr-2" />
                  Create Test
                </Button>
                <Button className="w-full justify-start" onClick={() => setActiveTab('library')}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Material
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );

  const CourseManagementContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Course Management</h2>
        <div className="flex gap-2">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Course
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import Course
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{course.title}</h3>
                  <Badge variant="outline">Active</Badge>
                </div>
                <p className="text-sm text-muted-foreground">Instructor: {course.instructor}</p>
                
                {userRole === 'teacher' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Students Enrolled</span>
                      <span>{course.students}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Completion Rate</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} />
                  </div>
                )}

                <div className="space-y-2">
                  <Button className="w-full">
                    <Eye className="h-4 w-4 mr-2" />
                    View Course Details
                  </Button>
                  {userRole === 'teacher' && (
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-1" />
                        Add Live Class
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const AITutorContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">AI Tutor Assistant</h2>
          <p className="text-muted-foreground">Get instant help with your studies</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold">Ask Questions</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Get instant answers to your academic questions with step-by-step explanations.
            </p>
            <Button className="w-full">
              <MessageSquare className="h-4 w-4 mr-2" />
              Start Chat
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold">Photo Help</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Upload photos of problems and get detailed solutions with explanations.
            </p>
            <Button className="w-full" variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Upload Photo
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <Target className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold">Study Plan</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Get personalized study recommendations based on your progress and goals.
            </p>
            <Button className="w-full" variant="outline">
              <Target className="h-4 w-4 mr-2" />
              Create Plan
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Conversations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { question: 'How to solve quadratic equations?', subject: 'Mathematics', time: '2 hours ago' },
              { question: 'Explain Newton\'s laws of motion', subject: 'Physics', time: '1 day ago' },
              { question: 'What is photosynthesis?', subject: 'Biology', time: '2 days ago' }
            ].map((conversation, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <h4 className="font-medium text-sm">{conversation.question}</h4>
                  <p className="text-xs text-muted-foreground">{conversation.subject} • {conversation.time}</p>
                </div>
                <Button size="sm" variant="outline">
                  <Eye className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white p-4 sticky top-0 z-40">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            >
              <Menu className="h-4 w-4" />
            </Button>
            <h1 className="text-2xl font-bold text-primary">Saras Edu Hub</h1>
            <Badge variant={
              userRole === 'student' ? 'default' : 
              userRole === 'teacher' ? 'secondary' : 
              'destructive'
            }>
              {userRole}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setActiveTab('profile')}>
              <Avatar className="h-8 w-8">
                <AvatarFallback>{userName?.[0] || 'U'}</AvatarFallback>
              </Avatar>
            </Button>
            <Button variant="ghost" size="sm">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} border-r bg-white p-4 min-h-[calc(100vh-80px)] transition-all duration-300`}>
          <nav className="space-y-2">
            <NavigationItem
              icon={<BarChart3 className="h-4 w-4" />}
              label="Dashboard"
              value="dashboard"
              active={activeTab === 'dashboard'}
              onClick={() => setActiveTab('dashboard')}
            />
            
            <NavigationItem
              icon={<BookOpen className="h-4 w-4" />}
              label={userRole === 'teacher' ? 'Course Management' : 'My Courses'}
              value="courses"
              active={activeTab === 'courses'}
              onClick={() => setActiveTab('courses')}
            />
            
            <NavigationItem
              icon={<CalendarIcon className="h-4 w-4" />}
              label="Calendar"
              value="calendar"
              active={activeTab === 'calendar'}
              onClick={() => setActiveTab('calendar')}
            />
            
            <NavigationItem
              icon={<FileText className="h-4 w-4" />}
              label="Assignments"
              value="assignments"
              active={activeTab === 'assignments'}
              onClick={() => setActiveTab('assignments')}
            />
            
            <NavigationItem
              icon={<Award className="h-4 w-4" />}
              label="Tests & Grades"
              value="tests"
              active={activeTab === 'tests'}
              onClick={() => setActiveTab('tests')}
            />
            
            <NavigationItem
              icon={<Library className="h-4 w-4" />}
              label="Library"
              value="library"
              active={activeTab === 'library'}
              onClick={() => setActiveTab('library')}
            />

            {userRole === 'student' && (
              <>
                <NavigationItem
                  icon={<Trophy className="h-4 w-4" />}
                  label="Achievements"
                  value="achievements"
                  active={activeTab === 'achievements'}
                  onClick={() => setActiveTab('achievements')}
                />
                
                <NavigationItem
                  icon={<Brain className="h-4 w-4" />}
                  label="AI Tutor"
                  value="ai-tutor"
                  active={activeTab === 'ai-tutor'}
                  onClick={() => setActiveTab('ai-tutor')}
                />
              </>
            )}

            {userRole === 'admin' && (
              <NavigationItem
                icon={<Settings className="h-4 w-4" />}
                label="Admin Panel"
                value="admin"
                active={activeTab === 'admin'}
                onClick={() => setActiveTab('admin')}
              />
            )}
            
            <NavigationItem
              icon={<TrendingUp className="h-4 w-4" />}
              label="Analytics"
              value="analytics"
              active={activeTab === 'analytics'}
              onClick={() => setActiveTab('analytics')}
            />

            <NavigationItem
              icon={<User className="h-4 w-4" />}
              label="Profile"
              value="profile"
              active={activeTab === 'profile'}
              onClick={() => setActiveTab('profile')}
            />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && <DashboardContent />}
          {activeTab === 'courses' && <CourseManagementContent />}
          {activeTab === 'calendar' && <AdvancedCalendar userRole={userRole} userId={userId} />}
          {activeTab === 'assignments' && <AssignmentSystem userRole={userRole} userId={userId} />}
          {activeTab === 'tests' && <TestSystem userRole={userRole} userId={userId} />}
          {activeTab === 'library' && <LibrarySystem userRole={userRole} userId={userId} />}
          {activeTab === 'ai-tutor' && <AITutorContent />}
          {activeTab === 'profile' && <UserProfile userRole={userRole} userId={userId} userName={userName} />}
          {activeTab === 'admin' && userRole === 'admin' && <AdminManagement />}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Analytics Dashboard</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded">
                      <div className="text-center">
                        <TrendingUp className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-500">Analytics charts would appear here</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Progress Tracking</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded">
                      <div className="text-center">
                        <BarChart3 className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-500">Progress charts would appear here</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}