import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  Video, 
  Clock, 
  Calendar,
  Star,
  Download,
  Award,
  BookOpen,
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Activity,
  Mail,
  Settings,
  BarChart3,
  Bell,
  PlayCircle,
  FileText,
  ExternalLink
} from 'lucide-react';

interface EnhancedDashboardSectionsProps {
  userRole: 'student' | 'teacher' | 'admin';
}

export function EnhancedDashboardSections({ userRole }: EnhancedDashboardSectionsProps) {
  
  // Student Dashboard Sections
  const StudentSections = () => (
    <div className="space-y-6">
      {/* Upcoming Classes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="h-5 w-5" />
            Upcoming Classes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                id: 1,
                course: 'Advanced Mathematics',
                teacher: 'Dr. Sarah Johnson',
                time: '10:00 AM - 11:30 AM',
                date: 'Today',
                status: 'live',
                platform: 'Zoom'
              },
              {
                id: 2,
                course: 'Physics Fundamentals',
                teacher: 'Prof. Michael Chen',
                time: '2:00 PM - 3:30 PM',
                date: 'Today',
                status: 'scheduled',
                platform: 'Google Meet'
              },
              {
                id: 3,
                course: 'Computer Science Basics',
                teacher: 'Dr. Emily Davis',
                time: '9:00 AM - 10:30 AM',
                date: 'Tomorrow',
                status: 'scheduled',
                platform: 'Zoom'
              }
            ].map((class_) => (
              <div key={class_.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    class_.status === 'live' ? 'bg-red-500 animate-pulse' : 'bg-blue-500'
                  }`} />
                  <div>
                    <h4 className="font-medium">{class_.course}</h4>
                    <p className="text-sm text-muted-foreground">{class_.teacher}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{class_.time}</span>
                      <span>•</span>
                      <span>{class_.date}</span>
                      <span>•</span>
                      <span>{class_.platform}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {class_.status === 'live' && (
                    <Badge className="bg-red-100 text-red-700">
                      Live Now
                    </Badge>
                  )}
                  <Button size="sm" className={class_.status === 'live' ? 'bg-red-600 hover:bg-red-700' : ''}>
                    <Video className="h-3 w-3 mr-1" />
                    {class_.status === 'live' ? 'Join Now' : 'Join Class'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                id: 1,
                type: 'video',
                title: 'Watched: Integration Techniques',
                course: 'Advanced Mathematics',
                time: '2 hours ago',
                progress: 85,
                icon: PlayCircle,
                color: 'text-blue-600'
              },
              {
                id: 2,
                type: 'quiz',
                title: 'Quiz Score: Derivatives & Applications',
                course: 'Advanced Mathematics',
                time: '1 day ago',
                score: 94,
                icon: Award,
                color: 'text-yellow-600'
              },
              {
                id: 3,
                type: 'download',
                title: 'Downloaded: Physics Lab Manual',
                course: 'Physics Fundamentals',
                time: '2 days ago',
                size: '2.4 MB',
                icon: Download,
                color: 'text-green-600'
              },
              {
                id: 4,
                type: 'assignment',
                title: 'Submitted: Algorithm Analysis',
                course: 'Computer Science Basics',
                time: '3 days ago',
                status: 'Graded: A-',
                icon: FileText,
                color: 'text-purple-600'
              }
            ].map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center`}>
                  <activity.icon className={`h-4 w-4 ${activity.color}`} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{activity.title}</h4>
                  <p className="text-xs text-muted-foreground">{activity.course}</p>
                  {activity.progress && (
                    <div className="flex items-center gap-2 mt-1">
                      <Progress value={activity.progress} className="h-1 w-24" />
                      <span className="text-xs text-muted-foreground">{activity.progress}%</span>
                    </div>
                  )}
                  {activity.score && (
                    <Badge variant="secondary" className="text-xs mt-1">Score: {activity.score}%</Badge>
                  )}
                  {activity.size && (
                    <span className="text-xs text-muted-foreground">{activity.size}</span>
                  )}
                  {activity.status && (
                    <Badge variant="secondary" className="text-xs mt-1">{activity.status}</Badge>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {activity.time}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* My Attendance Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            My Attendance Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { course: 'Advanced Mathematics', attended: 18, total: 20, percentage: 90 },
              { course: 'Physics Fundamentals', attended: 15, total: 18, percentage: 83 },
              { course: 'Computer Science Basics', attended: 16, total: 17, percentage: 94 }
            ].map((course, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{course.course}</h4>
                  <p className="text-xs text-muted-foreground">
                    {course.attended}/{course.total} classes attended
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-20">
                    <Progress value={course.percentage} />
                  </div>
                  <Badge className={`${
                    course.percentage >= 90 ? 'bg-green-100 text-green-700' :
                    course.percentage >= 75 ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {course.percentage}%
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Teacher Dashboard Sections
  const TeacherSections = () => (
    <div className="space-y-6">
      {/* My Courses Quick Access */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            My Courses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                id: 1,
                title: 'Advanced Mathematics',
                students: 45,
                progress: 78,
                nextClass: 'Today, 10:00 AM',
                status: 'active'
              },
              {
                id: 2,
                title: 'Calculus Fundamentals',
                students: 38,
                progress: 65,
                nextClass: 'Tomorrow, 2:00 PM',
                status: 'active'
              }
            ].map((course) => (
              <div key={course.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-medium">{course.title}</h4>
                  <Badge variant="secondary">{course.students} students</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Course Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} />
                  <p className="text-xs text-muted-foreground">
                    Next class: {course.nextClass}
                  </p>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline" className="flex-1">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    View Course
                  </Button>
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Today's Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Today's Schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                time: '10:00 AM - 11:30 AM',
                course: 'Advanced Mathematics',
                students: 45,
                room: 'Room 301',
                type: 'Lecture'
              },
              {
                time: '2:00 PM - 3:30 PM',
                course: 'Calculus Fundamentals',
                students: 38,
                room: 'Room 205',
                type: 'Lab Session'
              },
              {
                time: '4:00 PM - 5:00 PM',
                course: 'Office Hours',
                students: null,
                room: 'Office 102',
                type: 'Consultation'
              }
            ].map((schedule, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-8 bg-blue-500 rounded-full" />
                  <div>
                    <h4 className="font-medium text-sm">{schedule.course}</h4>
                    <p className="text-xs text-muted-foreground">
                      {schedule.time} • {schedule.room}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{schedule.type}</Badge>
                  {schedule.students && (
                    <span className="text-xs text-muted-foreground">{schedule.students} students</span>
                  )}
                  <Button size="sm" variant="outline">
                    <Video className="h-3 w-3 mr-1" />
                    Start Class
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity Log */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                action: 'Graded Assignment: Derivative Applications',
                course: 'Advanced Mathematics',
                time: '2 hours ago',
                count: '45 submissions'
              },
              {
                action: 'Uploaded new lecture: Integration by Parts',
                course: 'Advanced Mathematics',
                time: '1 day ago',
                count: '24 views'
              },
              {
                action: 'Created Quiz: Limits and Continuity',
                course: 'Calculus Fundamentals',
                time: '2 days ago',
                count: '38 students assigned'
              }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium text-sm">{activity.action}</h4>
                  <p className="text-xs text-muted-foreground">
                    {activity.course} • {activity.count}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button variant="outline" className="h-20 flex-col gap-2">
              <BookOpen className="h-5 w-5" />
              <span className="text-xs">Edit Course</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Bell className="h-5 w-5" />
              <span className="text-xs">Send Notice</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <FileText className="h-5 w-5" />
              <span className="text-xs">Create Assignment</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Award className="h-5 w-5" />
              <span className="text-xs">Create Quiz</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Admin Dashboard Sections  
  const AdminSections = () => (
    <div className="space-y-6">
      {/* Recent Platform Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Platform Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                id: 1,
                action: '25 new students registered',
                time: '2h ago',
                icon: Users,
                color: 'text-green-600',
                bgColor: 'bg-green-100'
              },
              {
                id: 2,
                action: '3 new courses published',
                time: '5h ago',
                icon: BookOpen,
                color: 'text-blue-600',
                bgColor: 'bg-blue-100'
              },
              {
                id: 3,
                action: 'System maintenance completed',
                time: 'yesterday',
                icon: Settings,
                color: 'text-purple-600',
                bgColor: 'bg-purple-100'
              },
              {
                id: 4,
                action: '156 assignments submitted',
                time: 'yesterday',
                icon: FileText,
                color: 'text-orange-600',
                bgColor: 'bg-orange-100'
              },
              {
                id: 5,
                action: 'Monthly revenue report generated',
                time: '2 days ago',
                icon: BarChart3,
                color: 'text-indigo-600',
                bgColor: 'bg-indigo-100'
              }
            ].map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-8 h-8 rounded-full ${activity.bgColor} flex items-center justify-center`}>
                  <activity.icon className={`h-4 w-4 ${activity.color}`} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{activity.action}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            System Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                id: 1,
                message: 'Database backup completed successfully',
                severity: 'Low',
                time: '1h ago',
                status: 'resolved'
              },
              {
                id: 2,
                message: 'High server load detected on main server',
                severity: 'Medium',
                time: '3h ago',
                status: 'monitoring'
              },
              {
                id: 3,
                message: 'Payment gateway integration test required',
                severity: 'High',
                time: '1 day ago',
                status: 'pending'
              }
            ].map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    alert.severity === 'High' ? 'bg-red-500' :
                    alert.severity === 'Medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`} />
                  <div>
                    <p className="font-medium text-sm">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={
                    alert.severity === 'High' ? 'destructive' :
                    alert.severity === 'Medium' ? 'default' :
                    'secondary'
                  }>
                    {alert.severity}
                  </Badge>
                  <Badge variant="outline" className={
                    alert.status === 'resolved' ? 'bg-green-50 text-green-700' :
                    alert.status === 'monitoring' ? 'bg-yellow-50 text-yellow-700' :
                    'bg-red-50 text-red-700'
                  }>
                    {alert.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Administrative Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Administrative Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                title: 'Manage Users',
                icon: Users,
                description: 'Add, edit, or remove users',
                color: 'text-blue-600',
                bgColor: 'bg-blue-100'
              },
              {
                title: 'Course Overview',
                icon: BookOpen,
                description: 'View all courses and statistics',
                color: 'text-green-600',
                bgColor: 'bg-green-100'
              },
              {
                title: 'Send Notice',
                icon: Mail,
                description: 'Send platform-wide announcements',
                color: 'text-purple-600',
                bgColor: 'bg-purple-100'
              },
              {
                title: 'System Settings',
                icon: Settings,
                description: 'Configure platform settings',
                color: 'text-orange-600',
                bgColor: 'bg-orange-100'
              }
            ].map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-24 flex flex-col items-center justify-center gap-2 p-4 hover:bg-gray-50"
              >
                <div className={`w-8 h-8 rounded-full ${action.bgColor} flex items-center justify-center`}>
                  <action.icon className={`h-4 w-4 ${action.color}`} />
                </div>
                <div className="text-center">
                  <p className="font-medium text-xs">{action.title}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Render appropriate sections based on user role
  switch (userRole) {
    case 'student':
      return <StudentSections />;
    case 'teacher':
      return <TeacherSections />;
    case 'admin':
      return <AdminSections />;
    default:
      return <StudentSections />;
  }
}