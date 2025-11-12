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
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../App';

export function StudentDashboard() {
  const { user, logout } = useAuth();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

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

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // Mock AI response
      setTimeout(() => {
        setChatMessage('');
      }, 1000);
    }
  };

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
            <Badge variant="secondary">Student</Badge>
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
                <p className="text-muted-foreground">Continue your learning journey</p>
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
                      <Clock className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Hours Learned</p>
                        <p className="text-2xl font-bold">45</p>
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
                      <BarChart3 className="h-5 w-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Rank</p>
                        <p className="text-2xl font-bold">#12</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity & Upcoming Classes */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Test Scores</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recentTests.map((test) => (
                      <div key={test.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4>{test.title}</h4>
                          <p className="text-sm text-muted-foreground">{test.date}</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{test.score}/{test.maxScore}</div>
                          <div className="text-sm text-muted-foreground">{Math.round((test.score/test.maxScore)*100)}%</div>
                        </div>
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

          {activeTab === 'assignments' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Assignments</h2>
              <div className="space-y-4">
                {assignments.map((assignment) => (
                  <Card key={assignment.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold">{assignment.title}</h3>
                          <p className="text-sm text-muted-foreground">{assignment.course}</p>
                          <p className="text-sm text-muted-foreground">Due: {assignment.dueDate}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          {assignment.grade && (
                            <Badge variant="outline">{assignment.grade}</Badge>
                          )}
                          <Badge variant={
                            assignment.status === 'pending' ? 'destructive' : 
                            assignment.status === 'submitted' ? 'secondary' : 'default'
                          }>
                            {assignment.status}
                          </Badge>
                          {assignment.status === 'pending' && (
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button size="sm">
                                  <Upload className="h-4 w-4 mr-2" />
                                  Submit
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Submit Assignment</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <label className="text-sm font-medium">Upload File</label>
                                    <Input type="file" accept=".pdf,.doc,.docx,.jpg,.png" />
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">Comments (Optional)</label>
                                    <Textarea placeholder="Any additional comments..." />
                                  </div>
                                  <Button className="w-full">Submit Assignment</Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tests' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Tests & Grades</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Test Results</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentTests.map((test) => (
                      <div key={test.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">{test.title}</h4>
                          <p className="text-sm text-muted-foreground">{test.date}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">{test.score}/{test.maxScore}</div>
                          <div className={`text-sm ${test.score/test.maxScore >= 0.8 ? 'text-green-600' : test.score/test.maxScore >= 0.6 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {Math.round((test.score/test.maxScore)*100)}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span>Mathematics</span>
                          <span>85%</span>
                        </div>
                        <Progress value={85} />
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span>Physics</span>
                          <span>92%</span>
                        </div>
                        <Progress value={92} />
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span>Chemistry</span>
                          <span>78%</span>
                        </div>
                        <Progress value={78} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Class Schedule</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {upcomingClasses.map((class_) => (
                      <div key={class_.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Video className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{class_.title}</h3>
                            <p className="text-sm text-muted-foreground">{class_.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant={class_.type === 'live' ? 'default' : 'secondary'}>
                            {class_.type}
                          </Badge>
                          <Button size="sm">
                            {class_.type === 'live' ? 'Join' : 'Watch'}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>

      {/* AI Tutor Chat */}
      <div className="fixed bottom-4 right-4">
        <Button
          onClick={() => setChatOpen(!chatOpen)}
          className="rounded-full w-12 h-12 shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>

        {chatOpen && (
          <Card className="absolute bottom-16 right-0 w-80 h-96 shadow-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">AI Tutor</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-64">
              <div className="flex-1 space-y-3 overflow-y-auto">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm">Hello! I'm your AI tutor. Ask me anything about your courses!</p>
                </div>
                {chatMessage && (
                  <div className="bg-primary p-3 rounded-lg text-primary-foreground ml-8">
                    <p className="text-sm">{chatMessage}</p>
                  </div>
                )}
              </div>
              <div className="flex gap-2 mt-3">
                <Input
                  placeholder="Ask a question..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button size="sm" onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}