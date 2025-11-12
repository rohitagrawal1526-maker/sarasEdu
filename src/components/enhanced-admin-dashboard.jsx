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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Switch } from './ui/switch';
import { 
  Users, 
  DollarSign, 
  BookOpen, 
  TrendingUp,
  Settings,
  Shield,
  Bell,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  AlertTriangle,
  BarChart3,
  Calendar,
  MessageSquare,
  Globe,
  Lock,
  Unlock,
  CreditCard,
  GraduationCap,
  UserCheck,
  UserX,
  FileText,
  Clock
} from 'lucide-react';
import { useAuth } from '../App';

export function EnhancedAdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedUser, setSelectedUser] = useState(null);
  const [createAnnouncementOpen, setCreateAnnouncementOpen] = useState(false);
  const [userDetailsOpen, setUserDetailsOpen] = useState(false);

  const systemStats = {
    totalUsers: 1247,
    activeUsers: 892,
    totalCourses: 156,
    totalRevenue: 48750,
    monthlyGrowth: 15.2,
    newSignups: 34,
    courseCompletions: 128,
    avgRating: 4.6
  };

  const detailedUsers = [
    { 
      id: 1, 
      name: 'Dr. Sarah Johnson', 
      email: 'sarah.johnson@email.com', 
      role: 'teacher', 
      status: 'active', 
      joinDate: '2024-01-15',
      lastLogin: '2024-01-20 10:30',
      courses: 3,
      students: 124,
      totalRevenue: 6200,
      permissions: {
        createCourse: true,
        manageLiveClasses: true,
        accessAnalytics: true,
        gradeStudents: true
      },
      paymentHistory: [
        { date: '2024-01-15', amount: 2000, type: 'Course Revenue', status: 'completed' },
        { date: '2024-01-10', amount: 1500, type: 'Course Revenue', status: 'completed' }
      ],
      enrolledCourses: []
    },
    { 
      id: 2, 
      name: 'John Smith', 
      email: 'john.smith@email.com', 
      role: 'student', 
      status: 'active', 
      joinDate: '2024-01-20',
      lastLogin: '2024-01-21 14:20',
      courses: 0,
      progress: 85,
      subscriptionPlan: 'Premium',
      permissions: {
        accessCourses: true,
        submitAssignments: true,
        joinLiveClasses: true,
        useAiTutor: true
      },
      paymentHistory: [
        { date: '2024-01-20', amount: 49, type: 'Monthly Subscription', status: 'completed' },
        { date: '2023-12-20', amount: 49, type: 'Monthly Subscription', status: 'completed' }
      ],
      enrolledCourses: [
        { id: 1, title: 'Advanced Mathematics', progress: 75, enrolled: '2024-01-20' },
        { id: 2, title: 'Physics Fundamentals', progress: 60, enrolled: '2024-01-21' }
      ]
    },
    { 
      id: 3, 
      name: 'Prof. Michael Chen', 
      email: 'michael.chen@email.com', 
      role: 'teacher', 
      status: 'pending', 
      joinDate: '2024-01-22',
      lastLogin: 'Never',
      courses: 0,
      application: 'PhD in Physics from MIT, 10 years teaching experience',
      permissions: {
        createCourse: false,
        manageLiveClasses: false,
        accessAnalytics: false,
        gradeStudents: false
      },
      paymentHistory: [],
      enrolledCourses: []
    }
  ];

  const subscriptionPlans = [
    {
      id: 1,
      name: 'Basic Plan',
      price: 29,
      duration: 'monthly',
      features: ['Access to 10 courses', 'Basic support', 'Mobile app access'],
      subscribers: 342,
      revenue: 9918,
      status: 'active'
    },
    {
      id: 2,
      name: 'Premium Plan',
      price: 49,
      duration: 'monthly',
      features: ['Access to all courses', 'Priority support', 'AI Tutor', 'Live classes'],
      subscribers: 189,
      revenue: 9261,
      status: 'active'
    },
    {
      id: 3,
      name: 'Enterprise Plan',
      price: 199,
      duration: 'monthly',
      features: ['Everything in Premium', 'Custom content', 'Analytics', 'API access'],
      subscribers: 23,
      revenue: 4577,
      status: 'active'
    }
  ];

  const courses = [
    {
      id: 1,
      title: 'Advanced Mathematics',
      instructor: 'Dr. Sarah Johnson',
      students: 124,
      revenue: 6200,
      rating: 4.8,
      status: 'active',
      createdAt: '2024-01-10',
      accessLevel: 'premium'
    },
    {
      id: 2,
      title: 'Physics Fundamentals',
      instructor: 'Prof. Michael Chen',
      students: 89,
      revenue: 4450,
      rating: 4.6,
      status: 'active',
      createdAt: '2024-01-15',
      accessLevel: 'basic'
    }
  ];

  const UserDetailsModal = ({ user, isOpen, onClose }) => (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>User Details - {user?.name}</DialogTitle>
        </DialogHeader>
        
        {user && (
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="permissions">Permissions</TabsTrigger>
              <TabsTrigger value="courses">Courses</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <Input defaultValue={user.name} />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input defaultValue={user.email} />
                    </div>
                    <div>
                      <Label>Role</Label>
                      <Select defaultValue={user.role}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="student">Student</SelectItem>
                          <SelectItem value="teacher">Teacher</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Status</Label>
                      <Select defaultValue={user.status}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="suspended">Suspended</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Join Date</Label>
                      <Input defaultValue={user.joinDate} disabled />
                    </div>
                    <div>
                      <Label>Last Login</Label>
                      <Input defaultValue={user.lastLogin || 'Never'} disabled />
                    </div>
                  </div>
                  
                  {user.role === 'teacher' && user.status === 'pending' && (
                    <div>
                      <Label>Application Details</Label>
                      <Textarea defaultValue={user.application} />
                    </div>
                  )}
                  
                  {user.role === 'student' && user.subscriptionPlan && (
                    <div>
                      <Label>Subscription Plan</Label>
                      <Input defaultValue={user.subscriptionPlan} disabled />
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="permissions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>User Permissions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(user.permissions).map(([permission, enabled]) => (
                    <div key={permission} className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium capitalize">{permission.replace(/([A-Z])/g, ' $1')}</h4>
                        <p className="text-sm text-muted-foreground">
                          {getPermissionDescription(permission)}
                        </p>
                      </div>
                      <Switch checked={enabled} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="courses" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>
                    {user.role === 'teacher' ? 'Created Courses' : 'Enrolled Courses'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {user.role === 'teacher' ? (
                    <div className="space-y-3">
                      <div className="text-center text-muted-foreground">
                        {user.courses} courses created • {user.students} total students
                      </div>
                      {/* Course list would go here */}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {user.enrolledCourses?.map(course => (
                        <div key={course.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <h4 className="font-medium">{course.title}</h4>
                            <p className="text-sm text-muted-foreground">Enrolled: {course.enrolled}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Progress value={course.progress} className="w-20" />
                            <span className="text-sm">{course.progress}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payments" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {user.paymentHistory?.map((payment, index) => (
                        <TableRow key={index}>
                          <TableCell>{payment.date}</TableCell>
                          <TableCell>${payment.amount}</TableCell>
                          <TableCell>{payment.type}</TableCell>
                          <TableCell>
                            <Badge variant={payment.status === 'completed' ? 'default' : 'secondary'}>
                              {payment.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );

  const getPermissionDescription = (permission) => {
    const descriptions = {
      createCourse: 'Ability to create and publish new courses',
      manageLiveClasses: 'Can schedule and conduct live classes',
      accessAnalytics: 'View detailed analytics and reports',
      gradeStudents: 'Grade assignments and provide feedback',
      accessCourses: 'Access to enrolled courses and content',
      submitAssignments: 'Submit assignments and take tests',
      joinLiveClasses: 'Participate in live class sessions',
      useAiTutor: 'Access to AI tutoring features'
    };
    return descriptions[permission] || 'Permission description';
  };

  const UserManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Enhanced User Management</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {detailedUsers.map((user) => (
          <Card key={user.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{user.name}</h4>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline">{user.role}</Badge>
                      <Badge variant={
                        user.status === 'active' ? 'default' : 
                        user.status === 'pending' ? 'secondary' : 'destructive'
                      }>
                        {user.status}
                      </Badge>
                      {user.subscriptionPlan && (
                        <Badge variant="outline">{user.subscriptionPlan}</Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right text-sm">
                    <div>Joined: {user.joinDate}</div>
                    <div>Last Login: {user.lastLogin}</div>
                    {user.role === 'teacher' && (
                      <div>{user.courses} courses • {user.students} students</div>
                    )}
                    {user.role === 'student' && user.progress && (
                      <div>{user.enrolledCourses?.length || 0} courses • {user.progress}% avg progress</div>
                    )}
                    {user.totalRevenue && (
                      <div className="text-green-600">${user.totalRevenue} revenue</div>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => {
                        setSelectedUser(user);
                        setUserDetailsOpen(true);
                      }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    
                    {user.status === 'pending' && (
                      <>
                        <Button size="sm" variant="default">
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="destructive">
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                    
                    {user.status === 'active' && (
                      <Button size="sm" variant="outline">
                        <Lock className="h-4 w-4" />
                      </Button>
                    )}
                    
                    {user.status === 'suspended' && (
                      <Button size="sm" variant="outline">
                        <Unlock className="h-4 w-4" />
                      </Button>
                    )}
                    
                    <Button size="sm" variant="outline">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <UserDetailsModal 
        user={selectedUser} 
        isOpen={userDetailsOpen} 
        onClose={() => setUserDetailsOpen(false)} 
      />
    </div>
  );

  const CourseAccessManagement = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Course Access Control</h3>
      
      <div className="space-y-4">
        {courses.map((course) => (
          <Card key={course.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{course.title}</h4>
                  <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <Badge variant="outline">{course.students} students</Badge>
                    <Badge variant="outline">${course.revenue} revenue</Badge>
                    <Badge variant="outline">★ {course.rating}</Badge>
                    <Badge variant={course.status === 'active' ? 'default' : 'secondary'}>
                      {course.status}
                    </Badge>
                    <Badge variant="secondary">{course.accessLevel} access</Badge>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Access Settings
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Course Access Settings - {course.title}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label>Access Level</Label>
                          <Select defaultValue={course.accessLevel}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="free">Free Access</SelectItem>
                              <SelectItem value="basic">Basic Plan Required</SelectItem>
                              <SelectItem value="premium">Premium Plan Required</SelectItem>
                              <SelectItem value="enterprise">Enterprise Plan Required</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-3">
                          <Label>User Role Permissions</Label>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span>Students can enroll</span>
                              <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span>Teachers can view analytics</span>
                              <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span>Admin approval required</span>
                              <Switch />
                            </div>
                          </div>
                        </div>
                        
                        <Button className="w-full">Save Access Settings</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-primary">Saras Edu Hub Admin</h1>
            <Badge variant="destructive">Enhanced Admin</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Dialog open={createAnnouncementOpen} onOpenChange={setCreateAnnouncementOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Bell className="h-4 w-4 mr-2" />
                  Create Announcement
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create System Announcement</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>Title</Label>
                    <Input placeholder="Announcement title" />
                  </div>
                  <div>
                    <Label>Content</Label>
                    <Textarea placeholder="Announcement content" />
                  </div>
                  <div>
                    <Label>Target Audience</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select audience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="students">Students Only</SelectItem>
                        <SelectItem value="teachers">Teachers Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">Publish Announcement</Button>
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
              variant={activeTab === 'users' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('users')}
            >
              <Users className="h-4 w-4 mr-2" />
              User Management
            </Button>
            <Button 
              variant={activeTab === 'access' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('access')}
            >
              <Shield className="h-4 w-4 mr-2" />
              Access Control
            </Button>
            <Button 
              variant={activeTab === 'courses' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('courses')}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Course Management
            </Button>
            <Button 
              variant={activeTab === 'subscriptions' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('subscriptions')}
            >
              <DollarSign className="h-4 w-4 mr-2" />
              Subscriptions
            </Button>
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
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold">Enhanced Admin Dashboard</h2>
                <p className="text-muted-foreground">Complete platform management and control</p>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Total Users</p>
                        <p className="text-2xl font-bold">{systemStats.totalUsers}</p>
                        <p className="text-sm text-green-600">+{systemStats.newSignups} this month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Total Courses</p>
                        <p className="text-2xl font-bold">{systemStats.totalCourses}</p>
                        <p className="text-sm text-green-600">+{Math.round(systemStats.monthlyGrowth)}% growth</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-yellow-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Total Revenue</p>
                        <p className="text-2xl font-bold">${systemStats.totalRevenue}</p>
                        <p className="text-sm text-green-600">+{systemStats.monthlyGrowth}% this month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Active Users</p>
                        <p className="text-2xl font-bold">{systemStats.activeUsers}</p>
                        <p className="text-sm text-muted-foreground">{Math.round((systemStats.activeUsers / systemStats.totalUsers) * 100)}% of total</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <UserCheck className="h-4 w-4 text-yellow-500" />
                        <span>Teacher Applications</span>
                      </div>
                      <Badge variant="secondary">1 pending</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-blue-500" />
                        <span>Course Approvals</span>
                      </div>
                      <Badge variant="secondary">2 pending</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-green-500" />
                        <span>Payment Issues</span>
                      </div>
                      <Badge variant="secondary">3 pending</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent User Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {detailedUsers.slice(0, 3).map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium text-sm">{user.name}</h4>
                            <p className="text-xs text-muted-foreground">{user.role} • {user.status}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {user.lastLogin === 'Never' ? 'New' : 'Active'}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'users' && <UserManagement />}
          {activeTab === 'access' && <CourseAccessManagement />}
          {/* Other tabs remain the same as original admin dashboard */}
        </main>
      </div>
    </div>
  );
}