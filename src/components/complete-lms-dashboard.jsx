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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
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
  Camera,
  Mic,
  Monitor,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Plus,
  Play,
  Download,
  Upload,
  MessageSquare,
  Brain,
  Zap,
  Target,
  TrendingUp,
  Medal,
  Crown,
  Gift,
  Eye,
  FileText,
  Headphones,
  Wifi,
  WifiOff,
  Activity,
  PieChart,
  LineChart,
  Sparkles,
  Library
} from 'lucide-react';
import { AssignmentSystem } from './assignment-system';
import { TestSystem } from './test-system';

interface CompleteLMSDashboardProps {
  userRole: 'student' | 'teacher' | 'parent';
  userId: string;
  userName: string;
}

export function CompleteLMSDashboard({ userRole, userId, userName }: CompleteLMSDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  // Mock data for all features
  const courses = [
    {
      id: 1,
      title: 'Advanced Mathematics',
      instructor: 'Dr. Sarah Johnson',  
      students: 124,
      progress: 75,
      rating: 4.8,
      nextClass: 'Today 2:00 PM',
      type: 'live',
      thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400'
    },
    {
      id: 2,
      title: 'Physics Fundamentals',
      instructor: 'Prof. Michael Chen',
      students: 89,
      progress: 60,
      rating: 4.6,
      nextClass: 'Tomorrow 10:00 AM',
      type: 'recorded',
      thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400'
    }
  ];

  const calendarEvents = [
    { date: '2024-01-25', type: 'live-class', title: 'Advanced Calculus', time: '10:00 AM', color: 'blue' },
    { date: '2024-01-25', type: 'test', title: 'Physics Mid-term', time: '2:00 PM', color: 'red' },
    { date: '2024-01-26', type: 'quiz', title: 'Chemistry Quiz', time: '11:00 AM', color: 'yellow' },
    { date: '2024-01-27', type: 'assignment', title: 'Math Assignment Due', time: '11:59 PM', color: 'green' },
    { date: '2024-01-28', type: 'announcement', title: 'New Course Material', time: '9:00 AM', color: 'purple' }
  ];

  const attendanceData = {
    overall: 87,
    courses: [
      { name: 'Mathematics', percentage: 92, sessions: 25, present: 23 },
      { name: 'Physics', percentage: 85, sessions: 20, present: 17 },
      { name: 'Chemistry', percentage: 78, sessions: 18, present: 14 }
    ]
  };

  const gamificationData = {
    points: 2450,
    level: 15,
    rank: 12,
    badges: [
      { name: 'Math Master', icon: '🧮', earned: true },
      { name: 'Perfect Attendance', icon: '🎯', earned: true },
      { name: 'Quiz Champion', icon: '🏆', earned: true },
      { name: 'Assignment Ace', icon: '📝', earned: false },
      { name: 'Study Streak', icon: '🔥', earned: true }
    ],
    achievements: [
      { title: 'Completed 50 Assignments', date: '2024-01-20', points: 100 },
      { title: '30-Day Study Streak', date: '2024-01-18', points: 200 },
      { title: 'Top 10 in Mathematics', date: '2024-01-15', points: 150 }
    ]
  };

  const leaderboard = [
    { rank: 1, name: 'Alice Johnson', points: 3200, avatar: 'AJ' },
    { rank: 2, name: 'Bob Smith', points: 2950, avatar: 'BS' },
    { rank: 3, name: 'Carol Davis', points: 2800, avatar: 'CD' },
    { rank: 4, name: 'David Wilson', points: 2650, avatar: 'DW' },
    { rank: 5, name: 'Emma Brown', points: 2500, avatar: 'EB' }
  ];

  const announcements = [
    {
      id: 1,
      title: 'New Physics Lab Equipment Available',
      content: 'We have upgraded our physics laboratory with new equipment for better learning experience.',
      date: '2024-01-22',
      course: 'Physics Fundamentals',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Mathematics Test Rescheduled',
      content: 'The mathematics mid-term test has been rescheduled to January 28th due to technical issues.',
      date: '2024-01-21',
      course: 'Advanced Mathematics',
      priority: 'medium'
    }
  ];

  const analyticsData = {
    student: {
      studyTime: { thisWeek: 18, lastWeek: 15, trend: 'up' },
      testScores: [85, 78, 92, 88, 76, 94, 89],
      attendance: { percentage: 87, trend: 'up' },
      assignments: { completed: 45, total: 52, percentage: 87 }
    },
    teacher: {
      totalStudents: 213,
      avgTestScore: 82,
      attendance: 88,
      engagement: 76,
      courseCompletion: 68
    }
  };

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
            <CardContent className="p-0">
              <div className="relative">
                <img 
                  src={course.thumbnail} 
                  alt={course.title} 
                  className="w-full h-48 object-cover rounded-t-lg" 
                />
                <Badge 
                  variant={course.type === 'live' ? 'destructive' : 'secondary'}
                  className="absolute top-2 right-2"
                >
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
              
              <div className="p-4">
                <h3 className="font-semibold mb-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{course.instructor}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} />
                </div>
                
                <div className="flex items-center justify-between text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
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
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Course Materials & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Materials</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {['Calculus Chapter 5 Notes.pdf', 'Physics Lab Manual.pdf', 'Chemistry Formulas.doc'].map((material, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm">{material}</span>
                </div>
                <Button size="sm" variant="outline">
                  <Download className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Announcements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="p-3 border rounded">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-sm">{announcement.title}</h4>
                  <Badge variant={announcement.priority === 'high' ? 'destructive' : 'secondary'} className="text-xs">
                    {announcement.priority}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{announcement.content}</p>
                <div className="flex justify-between text-xs">
                  <span>{announcement.course}</span>
                  <span>{announcement.date}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const CalendarSection = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Smart Calendar & Schedule</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Calendar View</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {calendarEvents.filter(event => event.date === '2024-01-25').map((event, index) => (
                <div key={index} className="flex items-center gap-3 p-3 border rounded">
                  <div className={`w-3 h-3 rounded-full bg-${event.color}-500`}></div>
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
    </div>
  );

  const AttendanceSection = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Attendance Tracking</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-green-600">{attendanceData.overall}%</div>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Course-wise Attendance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {attendanceData.courses.map((course, index) => (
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

        <Card>
          <CardHeader>
            <CardTitle>Recent Attendance Log</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { session: 'Advanced Mathematics', date: '2024-01-24', type: 'Live', status: 'Present', duration: '90 min' },
                { session: 'Physics Lab', date: '2024-01-23', type: 'Recorded', status: 'Present', duration: '60 min' },
                { session: 'Chemistry Lecture', date: '2024-01-22', type: 'Live', status: 'Absent', duration: '75 min' },
                { session: 'Math Tutorial', date: '2024-01-21', type: 'Live', status: 'Present', duration: '45 min' }
              ].map((log, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <h4 className="font-medium text-sm">{log.session}</h4>
                    <p className="text-xs text-muted-foreground">{log.date} • {log.type} • {log.duration}</p>
                  </div>
                  <Badge variant={log.status === 'Present' ? 'default' : 'destructive'} className="text-xs">
                    {log.status === 'Present' ? (
                      <><CheckCircle className="h-3 w-3 mr-1" /> Present</>
                    ) : (
                      <><XCircle className="h-3 w-3 mr-1" /> Absent</>
                    )}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const GamificationSection = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Achievements & Leaderboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <CardContent className="p-4 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-2" />
            <div className="text-2xl font-bold">{gamificationData.points}</div>
            <div className="text-sm opacity-90">Total Points</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
          <CardContent className="p-4 text-center">
            <Star className="h-8 w-8 mx-auto mb-2" />
            <div className="text-2xl font-bold">Level {gamificationData.level}</div>
            <div className="text-sm opacity-90">Current Level</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
          <CardContent className="p-4 text-center">
            <Crown className="h-8 w-8 mx-auto mb-2" />
            <div className="text-2xl font-bold">#{gamificationData.rank}</div>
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
            <div className="grid grid-cols-2 gap-4 mb-6">
              {gamificationData.badges.map((badge, index) => (
                <div key={index} className={`p-3 border rounded text-center ${
                  badge.earned ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <div className="text-sm font-medium">{badge.name}</div>
                  {badge.earned && <Badge variant="default" className="text-xs mt-1">Earned</Badge>}
                </div>
              ))}
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold">Recent Achievements</h4>
              {gamificationData.achievements.map((achievement, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded">
                  <div>
                    <h5 className="font-medium text-sm">{achievement.title}</h5>
                    <p className="text-xs text-muted-foreground">{achievement.date}</p>
                  </div>
                  <Badge variant="default" className="bg-green-600">
                    +{achievement.points} pts
                  </Badge>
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
              {leaderboard.map((student, index) => (
                <div key={index} className={`flex items-center gap-3 p-3 rounded ${
                  student.name === userName ? 'bg-blue-50 border border-blue-200' : 'border'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    student.rank === 1 ? 'bg-yellow-500' :
                    student.rank === 2 ? 'bg-gray-400' :
                    student.rank === 3 ? 'bg-orange-500' : 'bg-blue-500'
                  }`}>
                    {student.rank === 1 ? <Crown className="h-4 w-4" /> :
                     student.rank === 2 ? <Medal className="h-4 w-4" /> :
                     student.rank === 3 ? <Trophy className="h-4 w-4" /> :
                     student.rank}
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
      
      {userRole === 'student' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Study Time (This Week)</p>
                  <p className="text-2xl font-bold">{analyticsData.student.studyTime.thisWeek}h</p>
                  <p className="text-xs text-green-600">
                    +{analyticsData.student.studyTime.thisWeek - analyticsData.student.studyTime.lastWeek}h from last week
                  </p>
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
                  <p className="text-2xl font-bold">
                    {Math.round(analyticsData.student.testScores.reduce((a, b) => a + b) / analyticsData.student.testScores.length)}%
                  </p>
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
                  <p className="text-2xl font-bold">{analyticsData.student.attendance.percentage}%</p>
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
                  <p className="text-2xl font-bold">{analyticsData.student.assignments.percentage}%</p>
                  <p className="text-xs text-muted-foreground">
                    {analyticsData.student.assignments.completed}/{analyticsData.student.assignments.total} completed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {userRole === 'teacher' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-blue-500" />
              <div className="text-2xl font-bold">{analyticsData.teacher.totalStudents}</div>
              <div className="text-sm text-muted-foreground">Total Students</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Award className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
              <div className="text-2xl font-bold">{analyticsData.teacher.avgTestScore}%</div>
              <div className="text-sm text-muted-foreground">Avg Test Score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <div className="text-2xl font-bold">{analyticsData.teacher.attendance}%</div>
              <div className="text-sm text-muted-foreground">Attendance Rate</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Activity className="h-8 w-8 mx-auto mb-2 text-purple-500" />
              <div className="text-2xl font-bold">{analyticsData.teacher.engagement}%</div>
              <div className="text-sm text-muted-foreground">Engagement</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-red-500" />
              <div className="text-2xl font-bold">{analyticsData.teacher.courseCompletion}%</div>
              <div className="text-sm text-muted-foreground">Completion Rate</div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded">
              <div className="text-center">
                <LineChart className="h-12 w-12 mx-auto mb-2 text-gray-400" />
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
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded">
              <div className="text-center">
                <PieChart className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-500">Subject breakdown chart would appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const AIFeaturesSection = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">AI-Powered Features</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                <Zap className="h-5 w-5 text-white" />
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
              <Sparkles className="h-4 w-4 mr-2" />
              View Recommendations
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Learning Library</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold mb-2">Teacher-Curated Content</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Access materials, notes, and resources shared by your teachers
                </p>
                <Button size="sm" variant="outline">
                  <Library className="h-3 w-3 mr-2" />
                  Browse Library
                </Button>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <h4 className="font-semibold mb-2">AI-Generated Content</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Request custom learning materials tailored to your needs
                </p>
                <Button size="sm" variant="outline">
                  <Sparkles className="h-3 w-3 mr-2" />
                  Request Content
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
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
            {calendarEvents.slice(0, 4).map((event, index) => (
              <div key={index} className="flex items-center gap-3 p-3 border rounded">
                <div className={`w-3 h-3 rounded-full bg-${event.color}-500`}></div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{event.title}</h4>
                  <p className="text-xs text-muted-foreground">{event.date} • {event.time}</p>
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
                            <p className="text-2xl font-bold">{courses.length}</p>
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
                            <p className="text-2xl font-bold">B+</p>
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
                            <p className="text-2xl font-bold">87%</p>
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
                            <p className="text-2xl font-bold">{gamificationData.points}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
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