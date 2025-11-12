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
import { Switch } from './ui/switch';
import { Checkbox } from './ui/checkbox';
import { 
  Plus, 
  BookOpen, 
  Users, 
  Video, 
  FileText, 
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  Upload,
  Play,
  Edit,
  Trash2,
  MessageSquare,
  Clock,
  Award,
  Eye,
  Download,
  Send,
  CheckCircle,
  AlertCircle,
  Star,
  Camera,
  Timer,
  Brain,
  Zap,
  FileDown,
  MonitorSpeaker,
  Smartphone,
  Laptop
} from 'lucide-react';
import { useAuth } from '../App';

export function EnhancedTeacherDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [createTestOpen, setCreateTestOpen] = useState(false);
  const [createQuizOpen, setCreateQuizOpen] = useState(false);
  const [aiQuizOpen, setAiQuizOpen] = useState(false);

  const courses = [
    {
      id: 1,
      title: 'Advanced Mathematics',
      students: 45,
      lectures: 24,
      status: 'active',
      enrollment: 'open',
      rating: 4.8,
      revenue: 2250,
      thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400'
    },
    {
      id: 2,
      title: 'Calculus Fundamentals',
      students: 32,
      lectures: 18,
      status: 'active',
      enrollment: 'closed',
      rating: 4.6,
      revenue: 1600,
      thumbnail: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=400'
    }
  ];

  const students = [
    { id: 1, name: 'John Smith', email: 'john@example.com', progress: 85, lastActive: '2 hours ago', grade: 'A' },
    { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', progress: 92, lastActive: '1 day ago', grade: 'A+' },
    { id: 3, name: 'Mike Chen', email: 'mike@example.com', progress: 78, lastActive: '3 hours ago', grade: 'B+' },
    { id: 4, name: 'Emily Davis', email: 'emily@example.com', progress: 67, lastActive: '5 hours ago', grade: 'B' }
  ];

  const tests = [
    {
      id: 1,
      title: 'Mid-term Calculus Exam',
      course: 'Advanced Mathematics',
      type: 'test',
      scheduledDate: '2024-01-25 10:00',
      duration: 120,
      participants: 45,
      cameraRequired: true,
      status: 'scheduled',
      questions: 25,
      submissions: 0
    },
    {
      id: 2,
      title: 'Quick Algebra Quiz',
      course: 'Advanced Mathematics',
      type: 'quiz',
      scheduledDate: '2024-01-23 14:00',
      duration: 30,
      participants: 45,
      cameraRequired: false,
      status: 'completed',
      questions: 10,
      submissions: 43
    }
  ];

  const CreateTestDialog = () => (
    <Dialog open={createTestOpen} onOpenChange={setCreateTestOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Test</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Test Title</Label>
              <Input placeholder="Enter test title" />
            </div>
            <div>
              <Label>Course</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map(course => (
                    <SelectItem key={course.id} value={course.id.toString()}>
                      {course.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Scheduled Date & Time</Label>
              <Input type="datetime-local" />
            </div>
            <div>
              <Label>Duration (minutes)</Label>
              <Input type="number" placeholder="120" />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Security & Monitoring</h4>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Camera Access Required</Label>
                  <p className="text-sm text-muted-foreground">Students must enable camera during test</p>
                </div>
                <Switch />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Screen Recording</Label>
                  <p className="text-sm text-muted-foreground">Record student screen activity</p>
                </div>
                <Switch />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Tab Switching Detection</Label>
                  <p className="text-sm text-muted-foreground">Alert when students switch tabs</p>
                </div>
                <Switch />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-Submit on Time</Label>
                  <p className="text-sm text-muted-foreground">Automatically submit when time expires</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Device Restrictions</h4>
            <div className="grid grid-cols-3 gap-3">
              <div className="flex items-center space-x-2">
                <Checkbox id="desktop" defaultChecked />
                <div className="flex items-center gap-2">
                  <Laptop className="h-4 w-4" />
                  <Label htmlFor="desktop">Desktop</Label>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="tablet" />
                <div className="flex items-center gap-2">
                  <MonitorSpeaker className="h-4 w-4" />
                  <Label htmlFor="tablet">Tablet</Label>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="mobile" />
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4" />
                  <Label htmlFor="mobile">Mobile</Label>
                </div>
              </div>
            </div>
          </div>

          <div>
            <Label>Instructions for Students</Label>
            <Textarea placeholder="Enter test instructions..." />
          </div>

          <div className="flex gap-2">
            <Button className="flex-1">Create Test</Button>
            <Button variant="outline" className="flex-1">Save as Draft</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const CreateQuizDialog = () => (
    <Dialog open={createQuizOpen} onOpenChange={setCreateQuizOpen}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Create Quick Quiz</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Quiz Title</Label>
            <Input placeholder="Enter quiz title" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Course</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map(course => (
                    <SelectItem key={course.id} value={course.id.toString()}>
                      {course.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Duration (minutes)</Label>
              <Input type="number" placeholder="30" />
            </div>
          </div>

          <div>
            <Label>Number of Questions</Label>
            <Input type="number" placeholder="10" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Camera Monitoring</Label>
              <p className="text-sm text-muted-foreground">Require camera access</p>
            </div>
            <Switch />
          </div>

          <Button className="w-full">Create Quiz</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const AIQuizGeneratorDialog = () => (
    <Dialog open={aiQuizOpen} onOpenChange={setAiQuizOpen}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Quiz Generator
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Upload Document</Label>
            <Input type="file" accept=".pdf,.doc,.docx,.txt" />
            <p className="text-sm text-muted-foreground mt-1">
              Upload lecture notes, textbook chapters, or study materials
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Question Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mcq">Multiple Choice</SelectItem>
                  <SelectItem value="tf">True/False</SelectItem>
                  <SelectItem value="short">Short Answer</SelectItem>
                  <SelectItem value="mixed">Mixed Types</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Number of Questions</Label>
              <Input type="number" placeholder="10" defaultValue="10" />
            </div>
          </div>

          <div>
            <Label>Difficulty Level</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
                <SelectItem value="mixed">Mixed Difficulty</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Focus Topics (Optional)</Label>
            <Textarea placeholder="Specify particular topics to focus on..." />
          </div>

          <Button className="w-full">
            <Zap className="h-4 w-4 mr-2" />
            Generate Quiz with AI
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const TestManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Tests & Quizzes</h3>
        <div className="flex gap-2">
          <Button onClick={() => setCreateTestOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Test
          </Button>
          <Button variant="outline" onClick={() => setCreateQuizOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Quiz
          </Button>
          <Button variant="outline" onClick={() => setAiQuizOpen(true)}>
            <Brain className="h-4 w-4 mr-2" />
            AI Quiz
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {tests.map((test) => (
          <Card key={test.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold">{test.title}</h4>
                    <Badge variant="outline">{test.type}</Badge>
                    <Badge variant={test.status === 'scheduled' ? 'secondary' : 'default'}>
                      {test.status}
                    </Badge>
                    {test.cameraRequired && (
                      <Badge variant="destructive" className="flex items-center gap-1">
                        <Camera className="h-3 w-3" />
                        Camera
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2">{test.course}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {test.scheduledDate}
                    </div>
                    <div className="flex items-center gap-1">
                      <Timer className="h-4 w-4" />
                      {test.duration} min
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {test.participants} students
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="h-4 w-4" />
                      {test.questions} questions
                    </div>
                  </div>
                  
                  {test.status === 'completed' && (
                    <div className="mt-2">
                      <Progress value={(test.submissions / test.participants) * 100} className="w-48" />
                      <p className="text-sm text-muted-foreground mt-1">
                        {test.submissions}/{test.participants} submissions
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  {test.status === 'scheduled' && (
                    <Button size="sm">
                      <Play className="h-4 w-4 mr-2" />
                      Start Test
                    </Button>
                  )}
                  
                  {test.status === 'completed' && (
                    <Button size="sm" variant="outline">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Results
                    </Button>
                  )}
                  
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                  
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <CreateTestDialog />
      <CreateQuizDialog />
      <AIQuizGeneratorDialog />
    </div>
  );

  const LiveTestMonitoring = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Live Test Monitoring</h3>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="h-5 w-5" />
            Mid-term Calculus Exam - Live
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">42</p>
              <p className="text-sm text-muted-foreground">Connected</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">3</p>
              <p className="text-sm text-muted-foreground">Camera Issues</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">1</p>
              <p className="text-sm text-muted-foreground">Flagged</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">78</p>
              <p className="text-sm text-muted-foreground">Minutes Left</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {students.slice(0, 6).map((student) => (
              <Card key={student.id} className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-medium text-sm">{student.name}</h5>
                  <Badge variant="default" className="text-xs">Live</Badge>
                </div>
                <div className="bg-gray-200 h-20 rounded flex items-center justify-center mb-2">
                  <Camera className="h-6 w-6 text-gray-500" />
                </div>
                <div className="flex justify-between text-xs">
                  <span>Progress: 65%</span>
                  <span className="text-green-600">✓ Camera</span>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <MessageSquare className="h-4 w-4 mr-2" />
              Send Message
            </Button>
            <Button size="sm" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Monitoring Log
            </Button>
            <Button size="sm" variant="destructive">
              End Test for All
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-primary">Saras Edu Hub</h1>
            <Badge variant="secondary">Enhanced Teacher</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Button>
              <Video className="h-4 w-4 mr-2" />
              Start Live Class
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
              <BarChart3 className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
            <Button 
              variant={activeTab === 'courses' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('courses')}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              My Courses
            </Button>
            <Button 
              variant={activeTab === 'tests' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('tests')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Tests & Quizzes
            </Button>
            <Button 
              variant={activeTab === 'monitoring' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('monitoring')}
            >
              <Camera className="h-4 w-4 mr-2" />
              Live Monitoring
            </Button>
            <Button 
              variant={activeTab === 'students' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('students')}
            >
              <Users className="h-4 w-4 mr-2" />
              Students
            </Button>
            <Button 
              variant={activeTab === 'grading' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('grading')}
            >
              <Award className="h-4 w-4 mr-2" />
              Grading
            </Button>
            <Button 
              variant={activeTab === 'analytics' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('analytics')}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold">Enhanced Teacher Dashboard</h2>
                <p className="text-muted-foreground">Advanced course and assessment management</p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Total Students</p>
                        <p className="text-2xl font-bold">77</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Active Tests</p>
                        <p className="text-2xl font-bold">3</p>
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
                        <p className="text-2xl font-bold">82%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Revenue</p>
                        <p className="text-2xl font-bold">$3,850</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button className="h-20 flex-col" onClick={() => setCreateTestOpen(true)}>
                    <FileText className="h-6 w-6 mb-2" />
                    Create Test
                  </Button>
                  <Button className="h-20 flex-col" variant="outline" onClick={() => setCreateQuizOpen(true)}>
                    <Clock className="h-6 w-6 mb-2" />
                    Quick Quiz
                  </Button>
                  <Button className="h-20 flex-col" variant="outline" onClick={() => setAiQuizOpen(true)}>
                    <Brain className="h-6 w-6 mb-2" />
                    AI Quiz
                  </Button>
                  <Button className="h-20 flex-col" variant="outline">
                    <Video className="h-6 w-6 mb-2" />
                    Live Class
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'tests' && <TestManagement />}
          {activeTab === 'monitoring' && <LiveTestMonitoring />}
          
          {/* Other existing tabs remain the same */}
          {activeTab === 'courses' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">My Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <Card key={course.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                    <CardContent className="p-0">
                      <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover rounded-t-lg" />
                      <div className="p-4">
                        <h3 className="font-semibold mb-2">{course.title}</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>{course.students} students</span>
                            <span>{course.lectures} lectures</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm">{course.rating}</span>
                          </div>
                        </div>
                        <div className="mt-3 flex justify-between items-center">
                          <Badge variant={course.status === 'active' ? 'default' : 'secondary'}>
                            {course.status}
                          </Badge>
                          <span className="text-sm font-medium">${course.revenue}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Student Management</h2>
              <div className="space-y-4">
                {students.map((student) => (
                  <Card key={student.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold">{student.name}</h3>
                            <p className="text-sm text-muted-foreground">{student.email}</p>
                            <p className="text-sm text-muted-foreground">Last active: {student.lastActive}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm font-medium">Progress: {student.progress}%</div>
                            <div className="text-sm text-muted-foreground">Grade: {student.grade}</div>
                          </div>
                          <Progress value={student.progress} className="w-32" />
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}