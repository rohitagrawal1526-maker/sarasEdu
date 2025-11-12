import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Calendar as CalendarIcon,
  UserCheck,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Filter,
  Download,
  GraduationCap,
  Building,
  Search,
  QrCode,
  WifiOff,
  Wifi,
  AlertTriangle,
  BarChart3,
  Activity,
  Eye,
  Edit,
  Trash2,
  FileDown,
  Plus,
  Minus,
  Check,
  X,
  Info,
  Bell
} from 'lucide-react';

interface EnhancedAttendanceSystemProps {
  userRole: 'student' | 'teacher' | 'admin';
}

export function EnhancedAttendanceSystem({ userRole }: EnhancedAttendanceSystemProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>({
    from: new Date(new Date().setDate(new Date().getDate() - 30)),
    to: new Date()
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isOffline] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [activeSubTab, setActiveSubTab] = useState('overview');
  const [todayAttendanceStatus, setTodayAttendanceStatus] = useState<'present' | 'absent' | null>('present');

  // Mock data
  const courses = [
    { id: 'math', name: 'Advanced Mathematics', code: 'MATH301' },
    { id: 'physics', name: 'Physics Fundamentals', code: 'PHYS201' },
    { id: 'cs', name: 'Computer Science', code: 'CS101' }
  ];

  const studentAttendanceRecords = [
    {
      id: 1,
      date: '2024-01-15',
      courseName: 'Advanced Mathematics',
      timeSlot: '9:00 AM - 10:30 AM',
      status: 'present' as const,
      markedBy: 'Dr. Smith',
      markedAt: '9:05 AM'
    },
    {
      id: 2,
      date: '2024-01-15',
      courseName: 'Physics Fundamentals',
      timeSlot: '11:00 AM - 12:30 PM',
      status: 'absent' as const,
      markedBy: 'Prof. Johnson',
      markedAt: 'Auto-marked'
    },
    {
      id: 3,
      date: '2024-01-14',
      courseName: 'Computer Science',
      timeSlot: '2:00 PM - 3:30 PM',
      status: 'late' as const,
      markedBy: 'Dr. Chen',
      markedAt: '2:15 PM'
    },
    {
      id: 4,
      date: '2024-01-14',
      courseName: 'Advanced Mathematics',
      timeSlot: '9:00 AM - 10:30 AM',
      status: 'present' as const,
      markedBy: 'Dr. Smith',
      markedAt: '9:02 AM'
    },
    {
      id: 5,
      date: '2024-01-13',
      courseName: 'Physics Fundamentals',
      timeSlot: '11:00 AM - 12:30 PM',
      status: 'present' as const,
      markedBy: 'Prof. Johnson',
      markedAt: '11:00 AM'
    }
  ];

  const classStudents = [
    { id: '1', name: 'John Doe', rollNumber: 'CS001', email: 'john@example.com', status: 'present' as const },
    { id: '2', name: 'Jane Smith', rollNumber: 'CS002', email: 'jane@example.com', status: 'present' as const },
    { id: '3', name: 'Mike Johnson', rollNumber: 'CS003', email: 'mike@example.com', status: 'absent' as const },
    { id: '4', name: 'Sarah Wilson', rollNumber: 'CS004', email: 'sarah@example.com', status: 'present' as const },
    { id: '5', name: 'Tom Brown', rollNumber: 'CS005', email: 'tom@example.com', status: 'late' as const }
  ];

  const auditTrail = [
    {
      id: 1,
      studentId: 'CS001',
      studentName: 'John Doe',
      course: 'Advanced Mathematics',
      date: '2024-01-15',
      oldStatus: 'absent',
      newStatus: 'present',
      changedBy: 'Dr. Smith',
      changedAt: '2024-01-15 10:30:00',
      reason: 'Student was present but marked absent by mistake'
    },
    {
      id: 2,
      studentId: 'CS002',
      studentName: 'Jane Smith',
      course: 'Physics Fundamentals',
      date: '2024-01-14',
      oldStatus: 'present',
      newStatus: 'late',
      changedBy: 'Prof. Johnson',
      changedAt: '2024-01-14 14:15:00',
      reason: 'Arrived 15 minutes late'
    }
  ];

  const getAttendancePercentage = () => {
    const total = studentAttendanceRecords.length;
    const present = studentAttendanceRecords.filter(r => r.status === 'present').length;
    const late = studentAttendanceRecords.filter(r => r.status === 'late').length;
    return Math.round(((present + late * 0.5) / total) * 100);
  };

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 75) return 'text-green-600 bg-green-50 border-green-200';
    if (percentage >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getStatusBadge = (status: 'present' | 'absent' | 'late') => {
    const variants = {
      present: 'bg-green-100 text-green-800 border-green-200',
      absent: 'bg-red-100 text-red-800 border-red-200',
      late: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    return variants[status];
  };

  const toggleStudentAttendance = (studentId: string) => {
    setSelectedStudents(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const markAllPresent = () => {
    setSelectedStudents([]);
  };

  const markAllAbsent = () => {
    setSelectedStudents(classStudents.map(s => s.id));
  };

  // Student View Components
  const StudentAttendanceOverview = () => {
    const percentage = getAttendancePercentage();
    
    return (
      <div className="space-y-6">
        {/* Today's Attendance Notification */}
        {todayAttendanceStatus && (
          <Alert className="border-blue-200 bg-blue-50">
            <Bell className="h-4 w-4" />
            <AlertDescription>
              <strong>Today's Attendance:</strong> You are marked as{' '}
              <span className={`font-semibold ${
                todayAttendanceStatus === 'present' ? 'text-green-600' : 'text-red-600'
              }`}>
                {todayAttendanceStatus}
              </span>{' '}
              for today's classes.
            </AlertDescription>
          </Alert>
        )}

        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold">Attendance Overview</h3>
          <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-lg border ${getAttendanceColor(percentage)}`}>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${
                  percentage >= 75 ? 'bg-green-500' : 
                  percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                <span className="font-semibold">{percentage}% Overall</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg">
          <div className="flex-1 min-w-48">
            <Label htmlFor="course-filter">Course</Label>
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              <SelectTrigger id="course-filter">
                <SelectValue placeholder="Select Course" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                {courses.map(course => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 min-w-48">
            <Label htmlFor="date-from">From Date</Label>
            <Input
              id="date-from"
              type="date"
              value={dateRange.from.toISOString().split('T')[0]}
              onChange={(e) => setDateRange(prev => ({ ...prev, from: new Date(e.target.value) }))}
            />
          </div>
          <div className="flex-1 min-w-48">
            <Label htmlFor="date-to">To Date</Label>
            <Input
              id="date-to"
              type="date"
              value={dateRange.to.toISOString().split('T')[0]}
              onChange={(e) => setDateRange(prev => ({ ...prev, to: new Date(e.target.value) }))}
            />
          </div>
          <div className="flex items-end">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </div>

        {/* Summary Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Present</p>
                  <p className="text-2xl font-bold">
                    {studentAttendanceRecords.filter(r => r.status === 'present').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <XCircle className="h-8 w-8 text-red-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Absent</p>
                  <p className="text-2xl font-bold">
                    {studentAttendanceRecords.filter(r => r.status === 'absent').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Late</p>
                  <p className="text-2xl font-bold">
                    {studentAttendanceRecords.filter(r => r.status === 'late').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Percentage</p>
                  <p className="text-2xl font-bold">{percentage}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Attendance Table */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Course Name</TableHead>
                  <TableHead>Time Slot</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Marked By</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentAttendanceRecords.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                    <TableCell>{record.courseName}</TableCell>
                    <TableCell>{record.timeSlot}</TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(record.status)}>
                        {record.status.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>{record.markedBy}</TableCell>
                    <TableCell>{record.markedAt}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Teacher View Components
  const TeacherTakeAttendance = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-semibold">Take Attendance</h3>
          <p className="text-muted-foreground">Advanced Mathematics - Today, 9:00 AM</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {isOffline ? (
              <WifiOff className="h-4 w-4 text-red-500" />
            ) : (
              <Wifi className="h-4 w-4 text-green-500" />
            )}
            <span className={`text-sm ${isOffline ? 'text-red-600' : 'text-green-600'}`}>
              {isOffline ? 'Offline Ready' : 'Online'}
            </span>
          </div>
          <Button variant="outline">
            <QrCode className="h-4 w-4 mr-2" />
            QR Check-in
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg">
        <Button onClick={markAllPresent} variant="outline" className="flex-1">
          <CheckCircle className="h-4 w-4 mr-2" />
          Mark All Present
        </Button>
        <Button onClick={markAllAbsent} variant="outline" className="flex-1">
          <XCircle className="h-4 w-4 mr-2" />
          Mark All Absent
        </Button>
        <Button variant="outline" className="flex-1">
          <Download className="h-4 w-4 mr-2" />
          Export List
        </Button>
        <div className="flex-1 min-w-48">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Students List */}
      <Card>
        <CardHeader>
          <CardTitle>Students ({classStudents.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {classStudents.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`present-${student.id}`} className="text-sm">Present</Label>
                    <Switch
                      id={`present-${student.id}`}
                      checked={!selectedStudents.includes(student.id)}
                      onCheckedChange={() => toggleStudentAttendance(student.id)}
                    />
                  </div>
                  <Badge className={getStatusBadge(
                    selectedStudents.includes(student.id) ? 'absent' : 'present'
                  )}>
                    {selectedStudents.includes(student.id) ? 'ABSENT' : 'PRESENT'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 flex justify-end gap-4">
            <Button variant="outline">Save Draft</Button>
            <Button>Submit Attendance</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const TeacherAttendanceHistory = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-semibold">Attendance History</h3>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Calendar View</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { date: '2024-01-15', course: 'Advanced Mathematics', present: 18, total: 20 },
                { date: '2024-01-14', course: 'Calculus I', present: 15, total: 18 },
                { date: '2024-01-13', course: 'Advanced Mathematics', present: 19, total: 20 }
              ].map((session, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <p className="font-medium">{session.course}</p>
                    <p className="text-sm text-muted-foreground">{session.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{session.present}/{session.total}</p>
                    <p className="text-sm text-muted-foreground">
                      {Math.round((session.present / session.total) * 100)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Admin View Components
  const AdminAttendanceAnalytics = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-semibold">Attendance Analytics</h3>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileDown className="h-4 w-4 mr-2" />
            Download Report
          </Button>
          <Select defaultValue="thisMonth">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="thisWeek">This Week</SelectItem>
              <SelectItem value="thisMonth">This Month</SelectItem>
              <SelectItem value="thisYear">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Alert Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div>
                <p className="text-sm text-red-600">Below 60% Attendance</p>
                <p className="text-2xl font-bold text-red-700">23</p>
                <p className="text-xs text-red-600">Students need attention</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div>
                <p className="text-sm text-yellow-600">60-75% Attendance</p>
                <p className="text-2xl font-bold text-yellow-700">45</p>
                <p className="text-xs text-yellow-600">Students at risk</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm text-green-600">Above 75% Attendance</p>
                <p className="text-2xl font-bold text-green-700">312</p>
                <p className="text-xs text-green-600">Students on track</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Line Chart: Daily Attendance Trends</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Course-wise Heatmap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
              <div className="text-center">
                <Activity className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Heatmap: Course Attendance Patterns</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Audit Trail */}
      <Card>
        <CardHeader>
          <CardTitle>Audit Trail</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Change</TableHead>
                <TableHead>Changed By</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditTrail.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{record.studentName}</p>
                      <p className="text-sm text-muted-foreground">{record.studentId}</p>
                    </div>
                  </TableCell>
                  <TableCell>{record.course}</TableCell>
                  <TableCell>{record.date}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusBadge(record.oldStatus as any)}>
                        {record.oldStatus.toUpperCase()}
                      </Badge>
                      →
                      <Badge className={getStatusBadge(record.newStatus as any)}>
                        {record.newStatus.toUpperCase()}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>{record.changedBy}</TableCell>
                  <TableCell>{new Date(record.changedAt).toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderStudentView = () => (
    <StudentAttendanceOverview />
  );

  const renderTeacherView = () => (
    <Tabs value={activeSubTab} onValueChange={setActiveSubTab}>
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="overview">Take Attendance</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-6">
        <TeacherTakeAttendance />
      </TabsContent>
      <TabsContent value="history" className="mt-6">
        <TeacherAttendanceHistory />
      </TabsContent>
    </Tabs>
  );

  const renderAdminView = () => (
    <AdminAttendanceAnalytics />
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Attendance</h2>
          <p className="text-muted-foreground">
            {userRole === 'student' 
              ? 'Track your class attendance and maintain consistency'
              : userRole === 'teacher'
              ? 'Take attendance and monitor student presence'
              : 'Monitor and manage attendance across the platform'
            }
          </p>
        </div>
      </div>

      {userRole === 'student' && renderStudentView()}
      {userRole === 'teacher' && renderTeacherView()}
      {userRole === 'admin' && renderAdminView()}
    </div>
  );
}