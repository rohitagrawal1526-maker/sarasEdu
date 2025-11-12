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
  Star
} from 'lucide-react';
import { useAuth } from '../App';

export function TeacherDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [createCourseOpen, setCreateCourseOpen] = useState(false);
  const [liveClassOpen, setLiveClassOpen] = useState(false);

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

  const submissions = [
    { id: 1, student: 'John Smith', assignment: 'Problem Set 5', submittedAt: '2024-01-15 10:30', status: 'pending', file: 'problemset5.pdf' },
    { id: 2, student: 'Sarah Johnson', assignment: 'Lab Report 3', submittedAt: '2024-01-15 09:15', status: 'graded', grade: 'A-', file: 'lab3.pdf' },
    { id: 3, student: 'Mike Chen', assignment: 'Quiz 4', submittedAt: '2024-01-14 16:45', status: 'pending', file: 'quiz4.pdf' }
  ];

  const upcomingClasses = [
    { id: 1, title: 'Advanced Calculus', time: 'Today, 2:00 PM', students: 45 },
    { id: 2, title: 'Review Session', time: 'Tomorrow, 10:00 AM', students: 32 },
    { id: 3, title: 'Office Hours', time: 'Friday, 3:00 PM', students: 12 }
  ];

  const analytics = {
    totalStudents: 77,
    activeStudents: 65,
    averageGrade: 82,
    completionRate: 85,
    totalRevenue: 3850,
    monthlyGrowth: 12
  };

  const CourseManagement = ({ course }) => (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <img src={course.thumbnail} alt={course.title} className="w-32 h-20 object-cover rounded-lg" />
        <div className="flex-1">
          <h3 className="text-xl font-semibold">{course.title}</h3>
          <div className="mt-2 flex items-center gap-4">
            <Badge variant="secondary">{course.students} Students</Badge>
            <Badge variant="outline">{course.lectures} Lectures</Badge>
            <Badge variant={course.status === 'active' ? 'default' : 'secondary'}>
              {course.status}
            </Badge>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Star className="h-4 w-4 text-yellow-500" />
            <span>{course.rating}</span>
            <span className="text-muted-foreground">• ${course.revenue} revenue</span>
          </div>
        </div>
        <Button variant="outline" size="sm">
          <Edit className="h-4 w-4 mr-2" />
          Edit Course
        </Button>
      </div>

      <Tabs defaultValue="content" className="w-full">
        <TabsList>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold">Course Content</h4>
            <div className="flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Lecture
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Lecture</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label>Lecture Title</Label>
                      <Input placeholder="Enter lecture title" />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea placeholder="Lecture description" />
                    </div>
                    <div>
                      <Label>Video File</Label>
                      <Input type="file" accept="video/*" />
                    </div>
                    <div>
                      <Label>Materials</Label>
                      <Input type="file" accept=".pdf,.doc,.docx" multiple />
                    </div>
                    <Button className="w-full">Add Lecture</Button>
                  </div>
                </DialogContent>
              </Dialog>
              <Button size="sm" variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Bulk Upload
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((lecture) => (
              <Card key={lecture}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Play className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h5>Lecture {lecture}: Introduction to Limits</h5>
                        <p className="text-sm text-muted-foreground">45 minutes • 42 views</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="students" className="space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold">Enrolled Students ({course.students})</h4>
            <Button size="sm" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export List
            </Button>
          </div>

          <div className="space-y-3">
            {students.slice(0, course.students > 40 ? 4 : 3).map((student) => (
              <Card key={student.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h5>{student.name}</h5>
                        <p className="text-sm text-muted-foreground">{student.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm font-medium">{student.progress}% Complete</div>
                        <div className="text-sm text-muted-foreground">Grade: {student.grade}</div>
                      </div>
                      <Progress value={student.progress} className="w-24" />
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Enrollment</p>
                    <p className="text-2xl font-bold">{course.students}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Progress</p>
                    <p className="text-2xl font-bold">78%</p>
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
                    <p className="text-2xl font-bold">B+</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Course Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Video Completion Rate</span>
                    <span>85%</span>
                  </div>
                  <Progress value={85} />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Assignment Submission Rate</span>
                    <span>92%</span>
                  </div>
                  <Progress value={92} />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Student Engagement</span>
                    <span>78%</span>
                  </div>
                  <Progress value={78} />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Course Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Course Title</Label>
                <Input defaultValue={course.title} />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea defaultValue="Advanced mathematics course covering calculus, algebra, and more." />
              </div>
              <div>
                <Label>Price</Label>
                <Input type="number" defaultValue="50" />
              </div>
              <div>
                <Label>Enrollment Status</Label>
                <Select defaultValue={course.enrollment}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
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
            <Badge variant="secondary">Teacher</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Dialog open={liveClassOpen} onOpenChange={setLiveClassOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Video className="h-4 w-4 mr-2" />
                  Start Live Class
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Start Live Class</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>Class Title</Label>
                    <Input placeholder="Enter class title" />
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
                  <div>
                    <Label>Description</Label>
                    <Textarea placeholder="Class description (optional)" />
                  </div>
                  <Button className="w-full">Start Class</Button>
                </div>
              </DialogContent>
            </Dialog>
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
              <FileText className="h-4 w-4 mr-2" />
              Grading
            </Button>
            <Button 
              variant={activeTab === 'schedule' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('schedule')}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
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
                <h2 className="text-3xl font-bold">Teacher Dashboard</h2>
                <p className="text-muted-foreground">Manage your courses and students</p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Total Students</p>
                        <p className="text-2xl font-bold">{analytics.totalStudents}</p>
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
                        <p className="text-sm text-muted-foreground">Avg. Grade</p>
                        <p className="text-2xl font-bold">{analytics.averageGrade}%</p>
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
                        <p className="text-2xl font-bold">${analytics.totalRevenue}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions & Upcoming Classes */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Dialog open={createCourseOpen} onOpenChange={setCreateCourseOpen}>
                      <DialogTrigger asChild>
                        <Button className="w-full justify-start">
                          <Plus className="h-4 w-4 mr-2" />
                          Create New Course
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Create New Course</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Course Title</Label>
                            <Input placeholder="Enter course title" />
                          </div>
                          <div>
                            <Label>Description</Label>
                            <Textarea placeholder="Course description" />
                          </div>
                          <div>
                            <Label>Price</Label>
                            <Input type="number" placeholder="Course price" />
                          </div>
                          <div>
                            <Label>Course Thumbnail</Label>
                            <Input type="file" accept="image/*" />
                          </div>
                          <Button className="w-full">Create Course</Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline" className="w-full justify-start">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Content
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Create Assignment
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Video className="h-4 w-4 mr-2" />
                      Schedule Live Class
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
                        <div>
                          <h4 className="font-medium">{class_.title}</h4>
                          <p className="text-sm text-muted-foreground">{class_.time}</p>
                          <p className="text-sm text-muted-foreground">{class_.students} students</p>
                        </div>
                        <Button size="sm">
                          <Video className="h-4 w-4 mr-2" />
                          Start
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Student Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {students.slice(0, 4).map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{student.name}</h4>
                            <p className="text-sm text-muted-foreground">Last active: {student.lastActive}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={student.progress} className="w-20" />
                          <span className="text-sm">{student.progress}%</span>
                        </div>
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
                  <CourseManagement course={selectedCourse} />
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-bold">My Courses</h2>
                    <Dialog open={createCourseOpen} onOpenChange={setCreateCourseOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Create Course
                        </Button>
                      </DialogTrigger>
                    </Dialog>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                      <Card key={course.id} className="cursor-pointer hover:shadow-lg transition-shadow"
                            onClick={() => setSelectedCourse(course)}>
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
                </>
              )}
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

          {activeTab === 'grading' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Grading & Submissions</h2>
              <div className="space-y-4">
                {submissions.map((submission) => (
                  <Card key={submission.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{submission.assignment}</h3>
                          <p className="text-sm text-muted-foreground">Student: {submission.student}</p>
                          <p className="text-sm text-muted-foreground">Submitted: {submission.submittedAt}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          {submission.grade && (
                            <Badge variant="outline">{submission.grade}</Badge>
                          )}
                          <Badge variant={submission.status === 'pending' ? 'destructive' : 'default'}>
                            {submission.status}
                          </Badge>
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                          {submission.status === 'pending' && (
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button size="sm">Grade</Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Grade Submission</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <Label>Grade</Label>
                                    <Select>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select grade" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="A+">A+</SelectItem>
                                        <SelectItem value="A">A</SelectItem>
                                        <SelectItem value="A-">A-</SelectItem>
                                        <SelectItem value="B+">B+</SelectItem>
                                        <SelectItem value="B">B</SelectItem>
                                        <SelectItem value="B-">B-</SelectItem>
                                        <SelectItem value="C+">C+</SelectItem>
                                        <SelectItem value="C">C</SelectItem>
                                        <SelectItem value="F">F</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div>
                                    <Label>Feedback</Label>
                                    <Textarea placeholder="Provide feedback to the student..." />
                                  </div>
                                  <Button className="w-full">Submit Grade</Button>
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

          {activeTab === 'schedule' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Class Schedule</h2>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Class
                </Button>
              </div>
              <div className="space-y-4">
                {upcomingClasses.map((class_) => (
                  <Card key={class_.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Video className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{class_.title}</h3>
                            <p className="text-sm text-muted-foreground">{class_.time}</p>
                            <p className="text-sm text-muted-foreground">{class_.students} students expected</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm">
                            <Video className="h-4 w-4 mr-2" />
                            Start Class
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Analytics & Reports</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Active Students</p>
                        <p className="text-2xl font-bold">{analytics.activeStudents}</p>
                        <p className="text-sm text-green-600">+{analytics.monthlyGrowth}% this month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Completion Rate</p>
                        <p className="text-2xl font-bold">{analytics.completionRate}%</p>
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
                        <p className="text-2xl font-bold">{analytics.averageGrade}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Course Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courses.map((course) => (
                      <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">{course.title}</h4>
                          <p className="text-sm text-muted-foreground">{course.students} students • {course.rating} rating</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">${course.revenue}</div>
                          <div className="text-sm text-muted-foreground">Revenue</div>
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
    </div>
  );
}