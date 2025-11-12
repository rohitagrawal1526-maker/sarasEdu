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
  Unlock
} from 'lucide-react';
import { useAuth } from '../App';

export function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedUser, setSelectedUser] = useState(null);
  const [createAnnouncementOpen, setCreateAnnouncementOpen] = useState(false);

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

  const users = [
    { 
      id: 1, 
      name: 'Dr. Sarah Johnson', 
      email: 'sarah.johnson@email.com', 
      role: 'teacher', 
      status: 'active', 
      joinDate: '2024-01-15',
      courses: 3,
      students: 124
    },
    { 
      id: 2, 
      name: 'John Smith', 
      email: 'john.smith@email.com', 
      role: 'student', 
      status: 'active', 
      joinDate: '2024-01-20',
      courses: 5,
      progress: 85
    },
    { 
      id: 3, 
      name: 'Prof. Michael Chen', 
      email: 'michael.chen@email.com', 
      role: 'teacher', 
      status: 'pending', 
      joinDate: '2024-01-22',
      courses: 0,
      application: 'Teacher application pending review'
    },
    { 
      id: 4, 
      name: 'Emily Davis', 
      email: 'emily.davis@email.com', 
      role: 'student', 
      status: 'suspended', 
      joinDate: '2024-01-10',
      courses: 2,
      reason: 'Policy violation'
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
      createdAt: '2024-01-10'
    },
    {
      id: 2,
      title: 'Physics Fundamentals',
      instructor: 'Prof. Michael Chen',
      students: 89,
      revenue: 4450,
      rating: 4.6,
      status: 'active',
      createdAt: '2024-01-15'
    },
    {
      id: 3,
      title: 'Chemistry Basics',
      instructor: 'Dr. Emily Davis',
      students: 67,
      revenue: 3350,
      rating: 4.4,
      status: 'draft',
      createdAt: '2024-01-20'
    }
  ];

  const announcements = [
    {
      id: 1,
      title: 'Platform Maintenance Scheduled',
      content: 'The platform will undergo maintenance on January 25th from 2:00 AM to 4:00 AM UTC.',
      audience: 'all',
      createdAt: '2024-01-20',
      status: 'published'
    },
    {
      id: 2,
      title: 'New Feature: AI Quiz Generator',
      content: 'Teachers can now use AI to automatically generate quizzes from uploaded materials.',
      audience: 'teachers',
      createdAt: '2024-01-18',
      status: 'published'
    }
  ];

  const UserManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">User Management</h3>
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
        {users.map((user) => (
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
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right text-sm">
                    <div>Joined: {user.joinDate}</div>
                    {user.role === 'teacher' && (
                      <div>{user.courses} courses • {user.students} students</div>
                    )}
                    {user.role === 'student' && user.progress && (
                      <div>{user.courses} courses • {user.progress}% progress</div>
                    )}
                    {user.status === 'pending' && (
                      <div className="text-yellow-600">{user.application}</div>
                    )}
                    {user.status === 'suspended' && (
                      <div className="text-red-600">{user.reason}</div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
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
    </div>
  );

  const SubscriptionManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Subscription Plans</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Plan
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Subscription Plan</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Plan Name</Label>
                <Input placeholder="Enter plan name" />
              </div>
              <div>
                <Label>Price</Label>
                <Input type="number" placeholder="Plan price" />
              </div>
              <div>
                <Label>Duration</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Features</Label>
                <Textarea placeholder="List plan features (one per line)" />
              </div>
              <Button className="w-full">Create Plan</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subscriptionPlans.map((plan) => (
          <Card key={plan.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{plan.name}</CardTitle>
                  <div className="text-2xl font-bold">${plan.price}<span className="text-sm font-normal">/{plan.duration}</span></div>
                </div>
                <Badge variant={plan.status === 'active' ? 'default' : 'secondary'}>
                  {plan.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="text-sm flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="space-y-2 pt-4 border-t">
                <div className="flex justify-between">
                  <span className="text-sm">Subscribers</span>
                  <span className="font-medium">{plan.subscribers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Monthly Revenue</span>
                  <span className="font-medium">${plan.revenue}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button size="sm" variant="outline">
                  <Trash2 className="h-4 w-4" />
                </Button>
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
            <Badge variant="destructive">Admin</Badge>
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
            <Button 
              variant={activeTab === 'announcements' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('announcements')}
            >
              <Bell className="h-4 w-4 mr-2" />
              Announcements
            </Button>
            <Button 
              variant={activeTab === 'settings' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('settings')}
            >
              <Settings className="h-4 w-4 mr-2" />
              System Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold">Admin Dashboard</h2>
                <p className="text-muted-foreground">Monitor and manage the Saras Edu Hub platform</p>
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

              {/* Recent Activity & Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Platform Health</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>System Status</span>
                      <Badge variant="default" className="bg-green-500">Online</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Server Load</span>
                      <div className="flex items-center gap-2">
                        <Progress value={45} className="w-20" />
                        <span className="text-sm">45%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Database Status</span>
                      <Badge variant="default" className="bg-green-500">Healthy</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Average Response Time</span>
                      <span className="text-sm">245ms</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Pending Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        <span>Teacher Applications</span>
                      </div>
                      <Badge variant="secondary">3 pending</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-blue-500" />
                        <span>Course Reviews</span>
                      </div>
                      <Badge variant="secondary">5 pending</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-green-500" />
                        <span>Support Tickets</span>
                      </div>
                      <Badge variant="secondary">12 open</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Registrations */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent User Registrations</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Join Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.slice(0, 4).map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{user.role}</Badge>
                          </TableCell>
                          <TableCell>{user.joinDate}</TableCell>
                          <TableCell>
                            <Badge variant={
                              user.status === 'active' ? 'default' : 
                              user.status === 'pending' ? 'secondary' : 'destructive'
                            }>
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'users' && <UserManagement />}

          {activeTab === 'courses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">Course Management</h3>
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
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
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
            </div>
          )}

          {activeTab === 'subscriptions' && <SubscriptionManagement />}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">Platform Analytics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Course Completions</p>
                        <p className="text-2xl font-bold">{systemStats.courseCompletions}</p>
                        <p className="text-sm text-green-600">This month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Avg. Rating</p>
                        <p className="text-2xl font-bold">{systemStats.avgRating}</p>
                        <p className="text-sm text-muted-foreground">Platform-wide</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-muted-foreground">Retention Rate</p>
                        <p className="text-2xl font-bold">87%</p>
                        <p className="text-sm text-green-600">+3% vs last month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subscriptionPlans.map((plan) => (
                      <div key={plan.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">{plan.name}</h4>
                          <p className="text-sm text-muted-foreground">{plan.subscribers} subscribers</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">${plan.revenue}</div>
                          <div className="text-sm text-muted-foreground">Monthly revenue</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'announcements' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">System Announcements</h3>
                <Dialog open={createAnnouncementOpen} onOpenChange={setCreateAnnouncementOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Announcement
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </div>

              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <Card key={announcement.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold">{announcement.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{announcement.content}</p>
                          <div className="flex items-center gap-2 mt-3">
                            <Badge variant="outline">
                              {announcement.audience === 'all' ? 'All Users' : 
                               announcement.audience === 'teachers' ? 'Teachers' : 'Students'}
                            </Badge>
                            <Badge variant={announcement.status === 'published' ? 'default' : 'secondary'}>
                              {announcement.status}
                            </Badge>
                            <span className="text-sm text-muted-foreground">{announcement.createdAt}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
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
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">System Settings</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Platform Configuration</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Platform Name</Label>
                      <Input defaultValue="Saras Edu Hub" />
                    </div>
                    <div>
                      <Label>Support Email</Label>
                      <Input defaultValue="support@sarasedu.com" />
                    </div>
                    <div>
                      <Label>Maximum File Upload Size (MB)</Label>
                      <Input type="number" defaultValue="100" />
                    </div>
                    <div>
                      <Label>Default Course Price</Label>
                      <Input type="number" defaultValue="49" />
                    </div>
                    <Button>Save Settings</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Two-Factor Authentication</h4>
                        <p className="text-sm text-muted-foreground">Require 2FA for all admin accounts</p>
                      </div>
                      <Badge variant="default">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Course Approval</h4>
                        <p className="text-sm text-muted-foreground">Require admin approval for new courses</p>
                      </div>
                      <Badge variant="secondary">Disabled</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Auto-suspend Users</h4>
                        <p className="text-sm text-muted-foreground">Suspend users after 3 policy violations</p>
                      </div>
                      <Badge variant="default">Enabled</Badge>
                    </div>
                    <Button variant="outline">Configure Security</Button>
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