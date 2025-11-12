import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { 
  FileText, 
  Play, 
  Clock, 
  Camera, 
  Mic,
  MicOff,
  Monitor,
  AlertTriangle,
  CheckCircle,
  Star,
  Plus,
  Eye,
  Edit,
  Trash2,
  Timer,
  Users,
  BookOpen,
  Award,
  BarChart3,
  Download,
  Send,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Volume2,
  VolumeX,
  Video,
  VideoOff,
  Shield,
  Activity
} from 'lucide-react';

interface Question {
  id: number;
  type: 'mcq' | 'descriptive' | 'true-false';
  question: string;
  options?: string[];
  correctAnswer?: string | number;
  marks: number;
  answer?: string | number;
  marked?: boolean;
}

interface Test {
  id: number;
  title: string;
  subject: string;
  course: string;
  type: 'test' | 'quiz';
  scheduledDate: string;
  duration: number; // in minutes
  totalMarks: number;
  questions: Question[];
  status: 'upcoming' | 'ongoing' | 'completed' | 'graded';
  cameraRequired: boolean;
  micRequired: boolean;
  screenMonitoring: boolean;
  tabSwitchDetection: boolean;
  instructions: string;
  submissionDate?: string;
  score?: number;
  grade?: string;
  teacherFeedback?: string;
  cheatingAlerts?: string[];
}

interface TestSystemProps {
  userRole: 'student' | 'teacher' | 'admin';
}

export function TestSystem({ userRole }: TestSystemProps) {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);
  const [createTestOpen, setCreateTestOpen] = useState(false);
  const [testInProgress, setTestInProgress] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  const [proctoring, setProctoring] = useState(false);

  // Mock data
  const tests: Test[] = [
    {
      id: 1,
      title: 'Calculus Mid-term Examination',
      subject: 'Mathematics',
      course: 'Advanced Mathematics',
      type: 'test',
      scheduledDate: '2024-01-25 10:00',
      duration: 120,
      totalMarks: 100,
      status: 'upcoming',
      cameraRequired: true,
      micRequired: false,
      screenMonitoring: true,
      tabSwitchDetection: true,
      instructions: 'This is a comprehensive test on calculus. Calculator allowed. Show all working.',
      questions: [
        {
          id: 1,
          type: 'mcq',
          question: 'What is the derivative of x²?',
          options: ['2x', 'x²', '2', 'x'],
          correctAnswer: 0,
          marks: 5
        },
        {
          id: 2,
          type: 'descriptive',
          question: 'Solve the integral ∫x²dx and explain your steps.',
          marks: 10
        }
      ]
    },
    {
      id: 2,
      title: 'Physics Quick Quiz',
      subject: 'Physics',
      course: 'Physics Fundamentals',
      type: 'quiz',
      scheduledDate: '2024-01-22 14:00',
      duration: 30,
      totalMarks: 50,
      status: 'completed',
      cameraRequired: false,
      micRequired: false,
      screenMonitoring: false,
      tabSwitchDetection: false,
      instructions: 'Quick quiz on wave motion. Multiple choice only.',
      score: 42,
      grade: 'A-',
      submissionDate: '2024-01-22 14:25',
      questions: []
    },
    {
      id: 3,
      title: 'Chemistry Test 1',
      subject: 'Chemistry',
      course: 'Chemistry Basics',
      type: 'test',
      scheduledDate: '2024-01-20 09:00',
      duration: 90,
      totalMarks: 75,
      status: 'graded',
      cameraRequired: true,
      micRequired: true,
      screenMonitoring: true,
      tabSwitchDetection: true,
      instructions: 'Comprehensive test on organic chemistry basics.',
      score: 65,
      grade: 'B',
      teacherFeedback: 'Good understanding of concepts. Work on molecular structure diagrams.',
      submissionDate: '2024-01-20 10:15',
      cheatingAlerts: ['Tab switch detected at 09:35', 'Camera blocked for 2 minutes'],
      questions: []
    }
  ];

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (testInProgress && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setTestInProgress(false);
            // Auto-submit test
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [testInProgress, timeRemaining]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTest = (test: Test) => {
    setSelectedTest(test);
    setTimeRemaining(test.duration * 60);
    setTestInProgress(true);
    setCurrentQuestion(0);
    if (test.cameraRequired) setCameraEnabled(true);
    if (test.micRequired) setMicEnabled(true);
    setProctoring(test.screenMonitoring);
  };

  const CreateTestDialog = () => (
    <Dialog open={createTestOpen} onOpenChange={setCreateTestOpen}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Test</DialogTitle>
          <DialogDescription>
            Create a comprehensive test with questions, proctoring settings, and scheduling options.
          </DialogDescription>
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
                  <SelectItem value="math">Advanced Mathematics</SelectItem>
                  <SelectItem value="physics">Physics Fundamentals</SelectItem>
                  <SelectItem value="chemistry">Chemistry Basics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Scheduled Date & Time</Label>
              <Input type="datetime-local" />
            </div>
            <div>
              <Label>Duration (minutes)</Label>
              <Input type="number" placeholder="120" />
            </div>
            <div>
              <Label>Total Marks</Label>
              <Input type="number" placeholder="100" />
            </div>
          </div>

          <div>
            <Label>Instructions</Label>
            <Textarea placeholder="Test instructions for students..." />
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Proctoring & Security
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Camera Access Required</Label>
                  <p className="text-sm text-muted-foreground">Students must enable camera</p>
                </div>
                <Switch />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Microphone Access</Label>
                  <p className="text-sm text-muted-foreground">Monitor audio during test</p>
                </div>
                <Switch />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Screen Monitoring</Label>
                  <p className="text-sm text-muted-foreground">Record screen activity</p>
                </div>
                <Switch />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Tab Switch Detection</Label>
                  <p className="text-sm text-muted-foreground">Alert on tab changes</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Questions</h4>
            <div className="border rounded-lg p-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-medium">Question 1</span>
                <Select defaultValue="mcq">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mcq">MCQ</SelectItem>
                    <SelectItem value="descriptive">Descriptive</SelectItem>
                    <SelectItem value="true-false">True/False</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-3">
                <Input placeholder="Enter question..." />
                <div className="grid grid-cols-2 gap-2">
                  <Input placeholder="Option A" />
                  <Input placeholder="Option B" />
                  <Input placeholder="Option C" />
                  <Input placeholder="Option D" />
                </div>
                <div className="flex items-center gap-4">
                  <Label>Correct Answer:</Label>
                  <RadioGroup defaultValue="a" className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="a" id="a" />
                      <Label htmlFor="a">A</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="b" id="b" />
                      <Label htmlFor="b">B</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="c" id="c" />
                      <Label htmlFor="c">C</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="d" id="d" />
                      <Label htmlFor="d">D</Label>
                    </div>
                  </RadioGroup>
                </div>
                <Input type="number" placeholder="Marks" className="w-24" />
              </div>
            </div>
            
            <Button variant="outline" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Question
            </Button>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1">Create Test</Button>
            <Button variant="outline" className="flex-1">Save as Draft</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const TestInterface = () => {
    if (!selectedTest || !testInProgress) return null;

    const currentQ = selectedTest.questions[currentQuestion];

    return (
      <div className="fixed inset-0 z-50 bg-background">
        {/* Header with timer and monitoring */}
        <div className="border-b bg-card p-4">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div>
              <h1 className="text-xl font-bold">{selectedTest.title}</h1>
              <p className="text-sm text-muted-foreground">{selectedTest.course}</p>
            </div>
            
            <div className="flex items-center gap-6">
              {/* Monitoring indicators */}
              <div className="flex items-center gap-3">
                {cameraEnabled && (
                  <div className="flex items-center gap-1 text-green-600">
                    <Camera className="h-4 w-4" />
                    <span className="text-xs">Camera On</span>
                  </div>
                )}
                {micEnabled && (
                  <div className="flex items-center gap-1 text-green-600">
                    <Mic className="h-4 w-4" />
                    <span className="text-xs">Mic On</span>
                  </div>
                )}
                {proctoring && (
                  <div className="flex items-center gap-1 text-blue-600">
                    <Monitor className="h-4 w-4" />
                    <span className="text-xs">Monitored</span>
                  </div>
                )}
              </div>
              
              {/* Timer */}
              <div className="text-right">
                <div className={`text-2xl font-mono font-bold ${
                  timeRemaining < 300 ? 'text-red-600' : 'text-primary'
                }`}>
                  {formatTime(timeRemaining)}
                </div>
                <p className="text-xs text-muted-foreground">Time Remaining</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex h-[calc(100vh-80px)]">
          {/* Camera preview (if enabled) */}
          {cameraEnabled && (
            <div className="w-64 border-r bg-card p-4">
              <div className="aspect-video bg-gray-800 rounded-lg mb-4 flex items-center justify-center">
                <Camera className="h-8 w-8 text-gray-400" />
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span>Camera Status:</span>
                  <Badge variant="default" className="bg-green-500">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Audio Status:</span>
                  <Badge variant={micEnabled ? "default" : "secondary"}>
                    {micEnabled ? "Monitoring" : "Off"}
                  </Badge>
                </div>
              </div>
            </div>
          )}

          {/* Question panel */}
          <div className="flex-1 p-6">
            <div className="max-w-4xl mx-auto">
              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm">Question {currentQuestion + 1} of {selectedTest.questions.length}</span>
                  <span className="text-sm">Marks: {currentQ?.marks}</span>
                </div>
                <Progress value={((currentQuestion + 1) / selectedTest.questions.length) * 100} />
              </div>

              {/* Question */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium mb-4">
                    Q{currentQuestion + 1}. {currentQ?.question}
                  </h3>

                  {currentQ?.type === 'mcq' && (
                    <RadioGroup className="space-y-3">
                      {currentQ.options?.map((option, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                          <Label htmlFor={`option-${index}`} className="cursor-pointer">
                            {String.fromCharCode(65 + index)}. {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}

                  {currentQ?.type === 'descriptive' && (
                    <Textarea 
                      placeholder="Write your detailed answer here..."
                      className="min-h-[200px]"
                    />
                  )}

                  {currentQ?.type === 'true-false' && (
                    <RadioGroup>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="true" id="true" />
                        <Label htmlFor="true">True</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="false" id="false" />
                        <Label htmlFor="false">False</Label>
                      </div>
                    </RadioGroup>
                  )}
                </CardContent>
              </Card>

              {/* Navigation */}
              <div className="flex justify-between items-center">
                <Button 
                  variant="outline"
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                <div className="flex gap-2">
                  <Button variant="outline">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Mark for Review
                  </Button>
                  
                  {currentQuestion === selectedTest.questions.length - 1 ? (
                    <Button 
                      onClick={() => {
                        setTestInProgress(false);
                        setSelectedTest(null);
                      }}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Submit Test
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => setCurrentQuestion(Math.min(selectedTest.questions.length - 1, currentQuestion + 1))}
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Question navigation sidebar */}
          <div className="w-64 border-l bg-card p-4">
            <h4 className="font-medium mb-4">Questions</h4>
            <div className="grid grid-cols-4 gap-2">
              {selectedTest.questions.map((q, index) => (
                <Button
                  key={index}
                  variant={index === currentQuestion ? "default" : "outline"}
                  size="sm"
                  className="w-full"
                  onClick={() => setCurrentQuestion(index)}
                >
                  {index + 1}
                </Button>
              ))}
            </div>
            
            <div className="mt-6 space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded"></div>
                <span>Current</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span>Marked</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 border border-gray-300 rounded"></div>
                <span>Not Visited</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const LiveProctoring = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Live Test Monitoring</h3>
        <div className="flex items-center gap-4">
          <Badge variant="default" className="bg-green-500">
            <Activity className="h-3 w-3 mr-1" />
            Live
          </Badge>
          <span className="text-sm text-muted-foreground">Chemistry Test 1 - In Progress</span>
        </div>
      </div>

      {/* Monitoring Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">42</div>
            <div className="text-sm text-muted-foreground">Students Online</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">3</div>
            <div className="text-sm text-muted-foreground">Alerts</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">1</div>
            <div className="text-sm text-muted-foreground">Violations</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">65</div>
            <div className="text-sm text-muted-foreground">Minutes Left</div>
          </CardContent>
        </Card>
      </div>

      {/* Student Monitoring Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 12 }, (_, i) => (
          <Card key={i} className="p-3">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-sm">Student {i + 1}</span>
                <Badge variant={i === 2 ? "destructive" : i === 5 ? "secondary" : "default"} className="text-xs">
                  {i === 2 ? "Alert" : i === 5 ? "Away" : "Active"}
                </Badge>
              </div>
              
              <div className="aspect-video bg-gray-800 rounded flex items-center justify-center">
                {i === 2 ? (
                  <VideoOff className="h-6 w-6 text-red-400" />
                ) : (
                  <Camera className="h-6 w-6 text-gray-400" />
                )}
              </div>
              
              <div className="flex justify-between text-xs">
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${
                    i === 2 ? 'bg-red-500' : i === 5 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}></div>
                  <span>Camera</span>
                </div>
                <div className="flex items-center gap-1">
                  {i === 3 ? <MicOff className="h-3 w-3 text-red-500" /> : <Mic className="h-3 w-3 text-green-500" />}
                  <span>Audio</span>
                </div>
              </div>
              
              <div className="text-xs text-muted-foreground">
                Progress: {Math.floor(Math.random() * 40) + 60}%
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  if (testInProgress) {
    return <TestInterface />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Tests & Grades</h2>
        <div className="flex gap-2">
          {userRole === 'teacher' && (
            <Button onClick={() => setCreateTestOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Test
            </Button>
          )}
        </div>
      </div>

      {userRole === 'teacher' && (
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="grading">Grading</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tests.map((test) => (
                <Card key={test.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold line-clamp-2">{test.title}</h3>
                        <Badge variant={
                          test.status === 'upcoming' ? 'secondary' :
                          test.status === 'ongoing' ? 'default' :
                          test.status === 'completed' ? 'outline' : 'default'
                        }>
                          {test.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-3 w-3" />
                          <span>{test.course}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          <span>{test.scheduledDate} • {test.duration} min</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="h-3 w-3" />
                          <span>{test.totalMarks} marks</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {test.cameraRequired && (
                          <Badge variant="outline" className="text-xs">
                            <Camera className="h-2 w-2 mr-1" />
                            Camera
                          </Badge>
                        )}
                        {test.screenMonitoring && (
                          <Badge variant="outline" className="text-xs">
                            <Monitor className="h-2 w-2 mr-1" />
                            Monitored
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button size="sm" className="flex-1">
                          <Eye className="h-3 w-3 mr-1" />
                          View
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

      {userRole === 'student' && (
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="upcoming">
              Upcoming Tests ({tests.filter(t => t.status === 'upcoming').length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed & Grades ({tests.filter(t => t.status === 'completed' || t.status === 'graded').length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {tests.filter(t => t.status === 'upcoming').map((test) => (
              <Card key={test.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{test.title}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                        <div>
                          <span className="text-muted-foreground">Subject:</span>
                          <div className="font-medium">{test.subject}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Date & Time:</span>
                          <div className="font-medium">{test.scheduledDate}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Duration:</span>
                          <div className="font-medium">{test.duration} minutes</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Total Marks:</span>
                          <div className="font-medium">{test.totalMarks}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-4">
                        {test.cameraRequired && (
                          <Badge variant="destructive" className="text-xs">
                            <Camera className="h-2 w-2 mr-1" />
                            Camera Required
                          </Badge>
                        )}
                        {test.micRequired && (
                          <Badge variant="destructive" className="text-xs">
                            <Mic className="h-2 w-2 mr-1" />
                            Mic Required
                          </Badge>
                        )}
                        {test.screenMonitoring && (
                          <Badge variant="secondary" className="text-xs">
                            <Monitor className="h-2 w-2 mr-1" />
                            Screen Monitored
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4">{test.instructions}</p>
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      <Button onClick={() => startTest(test)} className="bg-green-600 hover:bg-green-700">
                        <Play className="h-4 w-4 mr-2" />
                        Join Test
                      </Button>
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Instructions
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {tests.filter(t => t.status === 'completed' || t.status === 'graded').map((test) => (
              <Card key={test.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold">{test.title}</h3>
                        <Badge variant={test.status === 'graded' ? 'default' : 'secondary'}>
                          {test.status === 'graded' ? 'Graded' : 'Pending Evaluation'}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                        <div>
                          <span className="text-muted-foreground">Subject:</span>
                          <div className="font-medium">{test.subject}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Submitted:</span>
                          <div className="font-medium">{test.submissionDate}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Duration:</span>
                          <div className="font-medium">{test.duration} minutes</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Total Marks:</span>
                          <div className="font-medium">{test.totalMarks}</div>
                        </div>
                      </div>
                      
                      {test.score !== undefined && (
                        <div className="mb-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">Your Score:</span>
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold">{test.score}/{test.totalMarks}</span>
                              {test.grade && <Badge variant="outline">{test.grade}</Badge>}
                            </div>
                          </div>
                          <Progress value={(test.score / test.totalMarks) * 100} />
                          <div className="text-sm text-muted-foreground mt-1">
                            {Math.round((test.score / test.totalMarks) * 100)}% Score
                          </div>
                        </div>
                      )}
                      
                      {test.teacherFeedback && (
                        <div className="p-3 bg-blue-50 rounded border-l-4 border-blue-400 mb-4">
                          <h5 className="font-medium mb-1">Teacher Feedback:</h5>
                          <p className="text-sm">{test.teacherFeedback}</p>
                        </div>
                      )}
                      
                      {test.cheatingAlerts && test.cheatingAlerts.length > 0 && (
                        <div className="p-3 bg-red-50 rounded border-l-4 border-red-400 mb-4">
                          <h5 className="font-medium mb-1 text-red-800">Monitoring Alerts:</h5>
                          <ul className="text-sm text-red-700 space-y-1">
                            {test.cheatingAlerts.map((alert, index) => (
                              <li key={index}>• {alert}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download Report
                      </Button>
                      <Button variant="outline" size="sm">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        View Analysis
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      )}

      <CreateTestDialog />
    </div>
  );
}