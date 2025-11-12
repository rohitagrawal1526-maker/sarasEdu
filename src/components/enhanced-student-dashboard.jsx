import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  BookOpen, 
  Play, 
  Clock, 
  Award, 
  Star, 
  Search, 
  Bell, 
  LogOut,
  MessageCircle,
  FileText,
  Video,
  Download,
  Upload,
  Send,
  BarChart3,
  Calendar,
  CheckCircle,
  AlertCircle,
  Brain,
  Library,
  HelpCircle,
  Camera,
  Image,
  Sparkles,
  Users,
  MessageSquare,
  Bot,
  User,
  Zap,
  BookMarked,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../App';

export function EnhancedStudentDashboard() {
  const { user, logout } = useAuth();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [libraryTab, setLibraryTab] = useState('teacher');
  const [doubtTab, setDoubtTab] = useState('teacher');
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [teacherQAOpen, setTeacherQAOpen] = useState(false);
  const [aiDoubtOpen, setAiDoubtOpen] = useState(false);

  const courses = [
    {
      id: 1,
      title: 'Advanced Mathematics',
      instructor: 'Dr. Sarah Johnson',
      progress: 75,
      totalLectures: 24,
      completedLectures: 18,
      nextClass: 'Today, 2:00 PM',
      thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400'
    },
    {
      id: 2,
      title: 'Physics Fundamentals',
      instructor: 'Prof. Michael Chen',
      progress: 60,
      totalLectures: 20,
      completedLectures: 12,
      nextClass: 'Tomorrow, 10:00 AM',
      thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400'
    },
    {
      id: 3,
      title: 'Chemistry Basics',
      instructor: 'Dr. Emily Davis',
      progress: 45,
      totalLectures: 18,
      completedLectures: 8,
      nextClass: 'Friday, 3:00 PM',
      thumbnail: 'https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=400'
    }
  ];

  const teacherLibrary = [
    {
      id: 1,
      title: 'Calculus Fundamentals',
      type: 'document',
      subject: 'Mathematics',
      teacher: 'Dr. Sarah Johnson',
      uploadDate: '2024-01-20',
      downloads: 245,
      rating: 4.8
    },
    {
      id: 2,
      title: 'Physics Problem Set',
      type: 'worksheet',
      subject: 'Physics',
      teacher: 'Prof. Michael Chen',
      uploadDate: '2024-01-19',
      downloads: 189,
      rating: 4.6
    },
    {
      id: 3,
      title: 'Chemistry Lab Manual',
      type: 'manual',
      subject: 'Chemistry',
      teacher: 'Dr. Emily Davis',
      uploadDate: '2024-01-18',
      downloads: 156,
      rating: 4.7
    }
  ];

  const aiLibraryConversations = [
    {
      id: 1,
      question: "Explain quantum mechanics basics",
      response: "Quantum mechanics is the branch of physics that describes the behavior of matter and energy at the atomic and subatomic scale...",
      timestamp: "2024-01-20 14:30",
      subject: "Physics"
    },
    {
      id: 2,
      question: "How to solve quadratic equations?",
      response: "Quadratic equations can be solved using several methods: factoring, completing the square, or the quadratic formula...",
      timestamp: "2024-01-20 12:15",
      subject: "Mathematics"
    }
  ];

  const teacherQA = [
    {
      id: 1,
      question: "Can you explain the concept of derivatives in calculus?",
      student: "John Smith",
      subject: "Mathematics",
      timestamp: "2024-01-20 15:30",
      status: "answered",
      teacher: "Dr. Sarah Johnson",
      answer: "A derivative represents the rate of change of a function with respect to one of its variables. Think of it as the slope of the function at any given point...",
      answerTime: "2024-01-20 16:45"
    },
    {
      id: 2,
      question: "What's the difference between speed and velocity?",
      student: "Sarah Wilson",
      subject: "Physics",
      timestamp: "2024-01-20 14:20",
      status: "pending",
      teacher: null,
      answer: null
    }
  ];

  const assignments = [
    { id: 1, title: 'Math Problem Set 5', course: 'Advanced Mathematics', dueDate: '2024-01-15', status: 'pending', grade: null },
    { id: 2, title: 'Physics Lab Report', course: 'Physics Fundamentals', dueDate: '2024-01-18', status: 'submitted', grade: 'A-' },
    { id: 3, title: 'Chemistry Quiz 3', course: 'Chemistry Basics', dueDate: '2024-01-20', status: 'graded', grade: 'B+' }
  ];

  const recentTests = [
    { id: 1, title: 'Calculus Mid-term', score: 85, maxScore: 100, date: '2024-01-10' },
    { id: 2, title: 'Physics Quiz 2', score: 92, maxScore: 100, date: '2024-01-08' },
    { id: 3, title: 'Chemistry Test 1', score: 78, maxScore: 100, date: '2024-01-05' }
  ];

  const upcomingClasses = [
    { id: 1, title: 'Advanced Calculus', time: 'Today, 2:00 PM', type: 'live' },
    { id: 2, title: 'Quantum Physics', time: 'Tomorrow, 10:00 AM', type: 'live' },
    { id: 3, title: 'Organic Chemistry', time: 'Friday, 3:00 PM', type: 'recorded' }
  ];

  const AILibraryInterface = () => (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold">AI Learning Assistant</h3>
            <p className="text-sm text-muted-foreground">Ask me anything about your subjects!</p>
          </div>
        </div>
        
        <div className="space-y-3">
          <Input placeholder="Ask a question or request learning content..." />
          <div className="flex gap-2">
            <Button className="flex-1">
              <Brain className="h-4 w-4 mr-2" />
              Get AI Response
            </Button>
            <Button variant="outline">
              <Camera className="h-4 w-4 mr-2" />
              Upload Image
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-semibold">Recent AI Conversations</h4>
        {aiLibraryConversations.map((conv) => (
          <Card key={conv.id} className="p-4">
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <User className="h-5 w-5 text-blue-500 mt-1" />
                <div className="flex-1">
                  <p className="font-medium">{conv.question}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <Badge variant="outline">{conv.subject}</Badge>
                    <span>{conv.timestamp}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 pl-8">
                <Bot className="h-5 w-5 text-purple-500 mt-1" />
                <div className="flex-1">
                  <p className="text-sm">{conv.response}</p>
                  <Button size="sm" variant="ghost" className="mt-2">
                    Continue Conversation
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const TeacherLibraryInterface = () => (
    <div className="space-y-4">
      <div className="flex gap-4">
        <Input placeholder="Search teacher resources..." className="flex-1" />
        <Select>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by subject" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="mathematics">Mathematics</SelectItem>
            <SelectItem value="physics">Physics</SelectItem>
            <SelectItem value="chemistry">Chemistry</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teacherLibrary.map((resource) => (
          <Card key={resource.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{resource.title}</h4>
                  <p className="text-xs text-muted-foreground">by {resource.teacher}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">{resource.subject}</Badge>
                    <Badge variant="secondary" className="text-xs">{resource.type}</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500" />
                      <span className="text-xs">{resource.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs">{resource.downloads}</span>
                    </div>
                  </div>
                  
                  <Button size="sm" className="w-full mt-3">
                    <Download className="h-3 w-3 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const TeacherQAInterface = () => (
    <div className="space-y-4">
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-center gap-3 mb-3">
          <MessageSquare className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold">Ask Your Teachers</h3>
        </div>
        <Textarea placeholder="Ask a question to your teachers..." className="mb-3" />
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mathematics">Mathematics</SelectItem>
              <SelectItem value="physics">Physics</SelectItem>
              <SelectItem value="chemistry">Chemistry</SelectItem>
            </SelectContent>
          </Select>
          <Button className="flex-1">
            <Send className="h-4 w-4 mr-2" />
            Ask Question
          </Button>
        </div>
      </Card>

      <div className="space-y-3">
        <h4 className="font-semibold">Q&A History</h4>
        {teacherQA.map((qa) => (
          <Card key={qa.id} className="p-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <User className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{qa.question}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <Badge variant="outline">{qa.subject}</Badge>
                    <span>{qa.timestamp}</span>
                    <Badge variant={qa.status === 'answered' ? 'default' : 'secondary'}>
                      {qa.status}
                    </Badge>
                  </div>
                </div>
              </div>
              
              {qa.answer && (
                <div className="flex items-start gap-3 pl-11">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <GraduationCap className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-700">{qa.teacher}</p>
                    <p className="text-sm mt-1">{qa.answer}</p>
                    <p className="text-xs text-muted-foreground mt-1">{qa.answerTime}</p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const AIDoubtSolverInterface = () => (
    <div className="space-y-4">
      <Card className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <h3 className="font-semibold">AI Doubt Solver</h3>
          <Badge variant="secondary">Powered by Gemini</Badge>
        </div>
        
        <div className="space-y-3">
          <Textarea placeholder="Describe your doubt or paste your question here..." />
          
          <div className="flex gap-2">
            <Input type="file" accept="image/*" className="flex-1" />
            <Button variant="outline">
              <Image className="h-4 w-4 mr-2" />
              Upload Image
            </Button>
          </div>
          
          <Button className="w-full">
            <Brain className="h-4 w-4 mr-2" />
            Get Instant Solution
          </Button>
        </div>
      </Card>

      <Card className="p-4">
        <h4 className="font-semibold mb-3">Recent AI Solutions</h4>
        <div className="space-y-3">
          <div className="border-l-4 border-purple-400 pl-3">
            <p className="font-medium text-sm">How to find the derivative of x²?</p>
            <p className="text-sm text-muted-foreground mt-1">
              The derivative of x² is 2x. Using the power rule: d/dx(x^n) = nx^(n-1)
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className="text-xs">Mathematics</Badge>
              <span className="text-xs text-muted-foreground">2 minutes ago</span>
            </div>
          </div>
          
          <div className="border-l-4 border-purple-400 pl-3">
            <p className="font-medium text-sm">What is Newton's second law?</p>
            <p className="text-sm text-muted-foreground mt-1">
              Newton's second law states that F = ma, where F is force, m is mass, and a is acceleration.
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className="text-xs">Physics</Badge>
              <span className="text-xs text-muted-foreground">1 hour ago</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  const LibraryComponent = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Learning Library</h2>
        <Tabs value={libraryTab} onValueChange={setLibraryTab}>
          <TabsList>
            <TabsTrigger value="teacher">Teacher Resources</TabsTrigger>
            <TabsTrigger value="ai">AI Library</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {libraryTab === 'teacher' && <TeacherLibraryInterface />}
      {libraryTab === 'ai' && <AILibraryInterface />}
    </div>
  );

  const DoubtResolutionComponent = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Doubt Resolution</h2>
        <Tabs value={doubtTab} onValueChange={setDoubtTab}>
          <TabsList>
            <TabsTrigger value="teacher">Ask Teachers</TabsTrigger>
            <TabsTrigger value="ai">AI Doubt Solver</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {doubtTab === 'teacher' && <TeacherQAInterface />}
      {doubtTab === 'ai' && <AIDoubtSolverInterface />}
    </div>
  );

  const CourseDetail = ({ course }) => (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <img src={course.thumbnail} alt={course.title} className="w-32 h-20 object-cover rounded-lg" />
        <div className="flex-1">
          <h3 className="text-xl font-semibold">{course.title}</h3>
          <p className="text-muted-foreground">by {course.instructor}</p>
          <div className="mt-2 flex items-center gap-4">
            <Badge variant="secondary">{course.completedLectures}/{course.totalLectures} Lectures</Badge>
            <Badge variant="outline">Next: {course.nextClass}</Badge>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span>Course Progress</span>
          <span>{course.progress}%</span>
        </div>
        <Progress value={course.progress} className="w-full" />
      </div>

      <Tabs defaultValue="lectures" className="w-full">
        <TabsList>
          <TabsTrigger value="lectures">Lectures</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
        </TabsList>

        <TabsContent value="lectures" className="space-y-3">
          {[1, 2, 3, 4, 5].map((lecture) => (
            <Card key={lecture} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Play className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4>Lecture {lecture}: Introduction to Limits</h4>
                    <p className="text-sm text-muted-foreground">45 minutes</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {lecture <= course.completedLectures && (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  )}
                  <Button size="sm">
                    {lecture <= course.completedLectures ? 'Rewatch' : 'Watch'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="materials" className="space-y-3">
          {['Lecture Notes.pdf', 'Practice Problems.pdf', 'Reference Material.doc'].map((material, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-blue-500" />
                  <span>{material}</span>
                </div>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="assignments" className="space-y-3">
          {assignments.filter(a => a.course === course.title).map((assignment) => (
            <Card key={assignment.id} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4>{assignment.title}</h4>
                  <p className="text-sm text-muted-foreground">Due: {assignment.dueDate}</p>
                </div>
                <div className="flex items-center gap-2">
                  {assignment.status === 'graded' && (
                    <Badge variant="outline">{assignment.grade}</Badge>
                  )}
                  <Badge variant={assignment.status === 'pending' ? 'destructive' : 'default'}>
                    {assignment.status}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-primary">Saras Edu Hub</h1>
            <Badge variant="secondary">Enhanced Student</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
              </Avatar>
              <span className="hidden sm:block">{user?.name}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-white p-4">
          <nav className="space-y-2">
            <Button 
              variant={activeTab === 'dashboard' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('dashboard')}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
            <Button 
              variant={activeTab === 'courses' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('courses')}
            >
              <Video className="h-4 w-4 mr-2" />
              My Courses
            </Button>
            <Button 
              variant={activeTab === 'library' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('library')}
            >
              <Library className="h-4 w-4 mr-2" />
              Learning Library
            </Button>
            <Button 
              variant={activeTab === 'doubts' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('doubts')}
            >
              <HelpCircle className="h-4 w-4 mr-2" />
              Ask Doubts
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
            <Button 
              variant={activeTab === 'schedule' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('schedule')}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Welcome Section */}
              <div>
                <h2 className="text-3xl font-bold">Welcome back, {user?.name}!</h2>
                <p className="text-muted-foreground">Enhanced learning experience with AI assistance</p>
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
                      <Brain className="h-5 w-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">AI Interactions</p>
                        <p className="text-2xl font-bold">23</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-yellow-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Avg. Grade</p>
                        <p className="text-2xl font-bold">85%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Doubts Resolved</p>
                        <p className="text-2xl font-bold">12</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Access */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Learning</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setActiveTab('library')}
                    >
                      <Library className="h-4 w-4 mr-2" />
                      Browse Learning Library
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setActiveTab('doubts')}
                    >
                      <Brain className="h-4 w-4 mr-2" />
                      Ask AI Tutor
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setActiveTab('doubts')}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Ask Teachers
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Upcoming Classes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {upcomingClasses.map((class_) => (
                      <div key={class_.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <div>
                            <h4>{class_.title}</h4>
                            <p className="text-sm text-muted-foreground">{class_.time}</p>
                          </div>
                        </div>
                        <Badge variant={class_.type === 'live' ? 'default' : 'secondary'}>
                          {class_.type}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Continue Learning */}
              <Card>
                <CardHeader>
                  <CardTitle>Continue Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {courses.map((course) => (
                      <div key={course.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                           onClick={() => {setSelectedCourse(course); setActiveTab('courses');}}>
                        <img src={course.thumbnail} alt={course.title} className="w-full h-32 object-cover rounded-lg mb-3" />
                        <h4 className="font-semibold">{course.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{course.instructor}</p>
                        <Progress value={course.progress} className="mb-2" />
                        <p className="text-sm">{course.progress}% Complete</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'library' && <LibraryComponent />}
          {activeTab === 'doubts' && <DoubtResolutionComponent />}

          {activeTab === 'courses' && (
            <div className="space-y-6">
              {selectedCourse ? (
                <div>
                  <Button variant="ghost" onClick={() => setSelectedCourse(null)} className="mb-4">
                    ← Back to Courses
                  </Button>
                  <CourseDetail course={selectedCourse} />
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-bold">My Courses</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                      <Card key={course.id} className="cursor-pointer hover:shadow-lg transition-shadow"
                            onClick={() => setSelectedCourse(course)}>
                        <CardContent className="p-0">
                          <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover rounded-t-lg" />
                          <div className="p-4">
                            <h3 className="font-semibold mb-2">{course.title}</h3>
                            <p className="text-sm text-muted-foreground mb-3">{course.instructor}</p>
                            <div className="space-y-2">
                              <Progress value={course.progress} />
                              <div className="flex justify-between text-sm">
                                <span>{course.completedLectures}/{course.totalLectures} lectures</span>
                                <span>{course.progress}%</span>
                              </div>
                            </div>
                            <div className="mt-3 flex justify-between items-center">
                              <Badge variant="outline">Next: {course.nextClass}</Badge>
                              <Button size="sm">Continue</Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Other existing tabs remain similar but can be updated with enhanced features */}
          
        </main>
      </div>

      {/* Enhanced AI Chat Button */}
      <div className="fixed bottom-4 right-4">
        <Button
          onClick={() => setAiChatOpen(!aiChatOpen)}
          className="rounded-full w-14 h-14 shadow-lg bg-gradient-to-r from-blue-500 to-purple-500"
        >
          <Brain className="h-6 w-6" />
        </Button>

        {aiChatOpen && (
          <Card className="absolute bottom-20 right-0 w-96 h-[500px] shadow-xl">
            <CardHeader className="pb-3 bg-gradient-to-r from-blue-50 to-purple-50">
              <CardTitle className="text-sm flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                AI Learning Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-96">
              <div className="flex-1 space-y-3 overflow-y-auto p-2">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm">Hello! I'm your AI learning assistant. I can help you with:</p>
                  <ul className="text-xs mt-2 space-y-1">
                    <li>• Explaining complex concepts</li>
                    <li>• Solving math problems</li>
                    <li>• Answering questions from photos</li>
                    <li>• Creating study materials</li>
                  </ul>
                </div>
              </div>
              <div className="space-y-2 mt-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask me anything..."
                    className="flex-1"
                  />
                  <Button size="sm">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <Button size="sm" variant="outline" className="w-full">
                  <Camera className="h-3 w-3 mr-2" />
                  Upload Photo for Help
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}