import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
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
  FileText,
  Eye,
  Edit,
  TrendingUp,
  Target,
  LogOut
} from 'lucide-react';
import { AssignmentSystem } from './assignment-system';
import { TestSystem } from './test-system';

interface SimplifiedLMSDashboardProps {
  userRole: 'student' | 'teacher' | 'parent';
  userId: string;
  userName: string;
}

export function SimplifiedLMSDashboard({ userRole, userId, userName }: SimplifiedLMSDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Simplified mock data
  const courses = [
    {
      id: 1,
      title: 'Advanced Mathematics',
      instructor: 'Dr. Sarah Johnson',  
      students: 124,
      progress: 75,
      rating: 4.8,
      nextClass: 'Today 2:00 PM',
      type: 'live'
    },
    {
      id: 2,
      title: 'Physics Fundamentals',
      instructor: 'Prof. Michael Chen',
      students: 89,
      progress: 60,
      rating: 4.6,
      nextClass: 'Tomorrow 10:00 AM',
      type: 'recorded'
    }
  ];

  const stats = {
    activeCourses: courses.length,
    averageGrade: 'B+',
    attendance: 87,
    points: 2450
  };

  const upcomingEvents = [
    { id: 1, title: 'Advanced Calculus', time: 'Today 2:00 PM', type: 'live-class' },
    { id: 2, title: 'Physics Mid-term', time: 'Tomorrow 10:00 AM', type: 'test' },
    { id: 3, title: 'Chemistry Quiz', time: 'Friday 11:00 AM', type: 'quiz' }
  ];

  const CoursesSection = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">My Courses</h2>
        {userRole === 'teacher' && (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Course
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">{course.instructor}</p>
                  </div>
                  <Badge variant={course.type === 'live' ? 'destructive' : 'secondary'}>
                    {course.type === 'live' ? (
                      <>
                        <Video className="h-3 w-3 mr-1" />
                        Live
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 mr-1" />
                        Recorded
                      </>
                    )}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} />
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students}</span>
                  </div>
                </div>
                
                <Button className="w-full">
                  {course.type === 'live' ? (
                    <>
                      <Video className="h-4 w-4 mr-2" />
                      Join Live Class
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Continue Learning
                    </>
                  )}
                </Button>
                
                <div className="text-xs text-center text-muted-foreground">
                  Next: {course.nextClass}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const CalendarSection = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Schedule & Calendar</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-3 p-3 border rounded">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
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

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Math Assignment</span>
              <span className="text-red-600">2 days</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Physics Quiz</span>
              <span className="text-yellow-600">5 days</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Chemistry Report</span>
              <span className="text-green-600">1 week</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const AttendanceSection = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Attendance Tracking</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-green-600">{stats.attendance}%</div>
            <div className="text-sm text-muted-foreground">Overall Attendance</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-blue-600">45</div>
            <div className="text-sm text-muted-foreground">Classes Attended</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-purple-600">52</div>
            <div className="text-sm text-muted-foreground">Total Classes</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-yellow-600">7</div>
            <div className="text-sm text-muted-foreground">Absences</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Course-wise Attendance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { name: 'Mathematics', percentage: 92, sessions: 25, present: 23 },
            { name: 'Physics', percentage: 85, sessions: 20, present: 17 },
            { name: 'Chemistry', percentage: 78, sessions: 18, present: 14 }
          ].map((course, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">{course.name}</span>
                <span className="text-sm">{course.present}/{course.sessions} ({course.percentage}%)</span>
              </div>
              <Progress value={course.percentage} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const GamificationSection = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Achievements & Leaderboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <CardContent className="p-4 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-2" />
            <div className="text-2xl font-bold">{stats.points}</div>
            <div className="text-sm opacity-90">Total Points</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
          <CardContent className="p-4 text-center">
            <Star className="h-8 w-8 mx-auto mb-2" />
            <div className="text-2xl font-bold">Level 15</div>
            <div className="text-sm opacity-90">Current Level</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 mx-auto mb-2" />
            <div className="text-2xl font-bold">#12</div>
            <div className="text-sm opacity-90">Class Rank</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Badges & Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Math Master', icon: '🧮', earned: true },
                { name: 'Perfect Attendance', icon: '🎯', earned: true },
                { name: 'Quiz Champion', icon: '🏆', earned: true },
                { name: 'Assignment Ace', icon: '📝', earned: false }
              ].map((badge, index) => (
                <div key={index} className={`p-3 border rounded text-center ${
                  badge.earned ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <div className="text-sm font-medium">{badge.name}</div>
                  {badge.earned && <Badge variant="default" className="text-xs mt-1">Earned</Badge>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Class Leaderboard</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { rank: 1, name: 'Alice Johnson', points: 3200, avatar: 'AJ' },
                { rank: 2, name: 'Bob Smith', points: 2950, avatar: 'BS' },
                { rank: 3, name: 'Carol Davis', points: 2800, avatar: 'CD' },
                { rank: 4, name: 'David Wilson', points: 2650, avatar: 'DW' },
                { rank: 5, name: 'Emma Brown', points: 2500, avatar: 'EB' }
              ].map((student, index) => (
                <div key={index} className={`flex items-center gap-3 p-3 rounded ${
                  student.name === userName ? 'bg-blue-50 border border-blue-200' : 'border'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    student.rank === 1 ? 'bg-yellow-500' :
                    student.rank === 2 ? 'bg-gray-400' :
                    student.rank === 3 ? 'bg-orange-500' : 'bg-blue-500'
                  }`}>
                    {student.rank}
                  </div>
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{student.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{student.name}</div>
                    <div className="text-xs text-muted-foreground">{student.points} points</div>
                  </div>
                  {student.name === userName && (
                    <Badge variant="outline">You</Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const AnalyticsSection = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Analytics Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Study Time (This Week)</p>
                <p className="text-2xl font-bold">18h</p>
                <p className="text-xs text-green-600">+3h from last week</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Average Test Score</p>
                <p className="text-2xl font-bold">85%</p>
                <p className="text-xs text-green-600">Above class average</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Attendance Rate</p>
                <p className="text-2xl font-bold">{stats.attendance}%</p>
                <p className="text-xs text-green-600">Excellent attendance</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Assignments</p>
                <p className="text-2xl font-bold">87%</p>
                <p className="text-xs text-muted-foreground">45/52 completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-500">Performance chart would appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Subject-wise Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { subject: 'Mathematics', score: 92, color: 'bg-blue-500' },
                { subject: 'Physics', score: 85, color: 'bg-green-500' },
                { subject: 'Chemistry', score: 78, color: 'bg-yellow-500' }
              ].map((subject, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{subject.subject}</span>
                    <span className="text-sm">{subject.score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${subject.color}`}
                      style={{ width: `${subject.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const AIFeaturesSection = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">AI-Powered Features</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold">AI Tutor Assistant</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Get instant help with questions, solve problems step-by-step, and receive personalized explanations.
            </p>
            <Button className="w-full">
              <MessageSquare className="h-4 w-4 mr-2" />
              Ask AI Tutor
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold">Smart Quiz Generator</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Automatically generate quizzes from uploaded notes and documents using advanced AI.
            </p>
            <Button className="w-full" variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Generate Quiz
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <Target className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold">Personalized Learning</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Get customized learning paths and recommendations based on your performance and goals.
            </p>
            <Button className="w-full" variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              View Recommendations
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const ParentDashboard = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <h2 className="text-3xl font-bold">Parent Dashboard</h2>
        <Badge variant="secondary">Read-Only Access</Badge>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">87%</div>
            <div className="text-sm text-muted-foreground">Overall Attendance</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">B+</div>
            <div className="text-sm text-muted-foreground">Average Grade</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">15</div>
            <div className="text-sm text-muted-foreground">Assignments Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">3</div>
            <div className="text-sm text-muted-foreground">Tests This Month</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Grades & Tests</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { subject: 'Mathematics', test: 'Mid-term Exam', score: '85/100', grade: 'A-', date: '2024-01-20' },
              { subject: 'Physics', test: 'Quiz 3', score: '78/100', grade: 'B+', date: '2024-01-18' },
              { subject: 'Chemistry', test: 'Lab Report', score: '92/100', grade: 'A', date: '2024-01-15' }
            ].map((test, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <h4 className="font-medium text-sm">{test.subject}</h4>
                  <p className="text-xs text-muted-foreground">{test.test} • {test.date}</p>
                </div>
                <div className="text-right">
                  <div className="font-bold">{test.score}</div>
                  <Badge variant="outline">{test.grade}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-3 p-3 border rounded">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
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
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white p-4 sticky top-0 z-40">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-primary">Saras Edu Hub</h1>
            <Badge variant={
              userRole === 'student' ? 'default' : 
              userRole === 'teacher' ? 'secondary' : 
              'destructive'
            }>
              {userRole === 'parent' ? 'Parent View' : userRole}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarFallback>{userName?.[0] || 'U'}</AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="sm">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-white p-4 min-h-[calc(100vh-80px)]">
          <nav className="space-y-2">
            <Button 
              variant={activeTab === 'dashboard' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('dashboard')}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
            
            {userRole !== 'parent' && (
              <>
                <Button 
                  variant={activeTab === 'courses' ? 'default' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('courses')}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Courses
                </Button>
                
                <Button 
                  variant={activeTab === 'assignments' ? 'default' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('assignments')}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Assignments
                </Button>
                
                <Button 
                  variant={activeTab === 'tests' ? 'default' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('tests')}
                >
                  <Award className="h-4 w-4 mr-2" />
                  Tests & Grades
                </Button>
              </>
            )}
            
            <Button 
              variant={activeTab === 'calendar' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('calendar')}
            >
              <CalendarIcon className="h-4 w-4 mr-2" />
              Calendar
            </Button>
            
            <Button 
              variant={activeTab === 'attendance' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('attendance')}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Attendance
            </Button>
            
            {userRole === 'student' && (
              <>
                <Button 
                  variant={activeTab === 'gamification' ? 'default' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('gamification')}
                >
                  <Trophy className="h-4 w-4 mr-2" />
                  Achievements
                </Button>
                
                <Button 
                  variant={activeTab === 'ai-features' ? 'default' : 'ghost'} 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('ai-features')}
                >
                  <Brain className="h-4 w-4 mr-2" />
                  AI Features
                </Button>
              </>
            )}
            
            <Button 
              variant={activeTab === 'analytics' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('analytics')}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Analytics
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {userRole === 'parent' ? (
            <ParentDashboard />
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-3xl font-bold">Welcome back, {userName}!</h2>
                      <p className="text-muted-foreground">Here's what's happening in your learning journey</p>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-5 w-5 text-blue-500" />
                          <div>
                            <p className="text-sm text-muted-foreground">Active Courses</p>
                            <p className="text-2xl font-bold">{stats.activeCourses}</p>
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
                            <p className="text-2xl font-bold">{stats.averageGrade}</p>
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
                            <p className="text-2xl font-bold">{stats.attendance}%</p>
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
                            <p className="text-2xl font-bold">{stats.points}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recent Activity */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Today's Agenda</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {upcomingEvents.slice(0, 3).map((event) => (
                          <div key={event.id} className="flex items-center gap-3 p-3 border rounded">
                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                            <div className="flex-1">
                              <h4 className="font-medium text-sm">{event.title}</h4>
                              <p className="text-xs text-muted-foreground">{event.time}</p>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {event.type.replace('-', ' ')}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
              {activeTab === 'courses' && <CoursesSection />}
              {activeTab === 'assignments' && <AssignmentSystem userRole={userRole} userId={userId} />}
              {activeTab === 'tests' && <TestSystem userRole={userRole} userId={userId} />}
              {activeTab === 'calendar' && <CalendarSection />}
              {activeTab === 'attendance' && <AttendanceSection />}
              {activeTab === 'gamification' && <GamificationSection />}
              {activeTab === 'ai-features' && <AIFeaturesSection />}
              {activeTab === 'analytics' && <AnalyticsSection />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}