import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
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
  Building
} from 'lucide-react';

interface AttendanceSystemProps {
  userRole: 'student' | 'teacher' | 'admin';
}

export function AttendanceSystem({ userRole }: AttendanceSystemProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'daily' | 'monthly' | 'yearly'>('monthly');
  const [attendanceType, setAttendanceType] = useState<'students' | 'teachers'>('students');

  // Mock attendance data
  const attendanceData = {
    overall: {
      totalClasses: 120,
      attended: 104,
      percentage: 86.7,
      trend: '+2.3%'
    },
    courses: [
      {
        id: 1,
        name: 'Advanced Mathematics',
        totalClasses: 45,
        attended: 40,
        percentage: 88.9,
        recentAttendance: [1, 1, 0, 1, 1, 1, 0, 1, 1, 1] // 1 = present, 0 = absent
      },
      {
        id: 2,
        name: 'Physics Fundamentals',
        totalClasses: 38,
        attended: 32,
        percentage: 84.2,
        recentAttendance: [1, 1, 1, 0, 1, 1, 1, 1, 0, 1]
      },
      {
        id: 3,
        name: 'Computer Science',
        totalClasses: 37,
        attended: 32,
        percentage: 86.5,
        recentAttendance: [1, 0, 1, 1, 1, 1, 1, 1, 1, 0]
      }
    ],
    daily: [
      { date: '2024-01-15', courses: ['Math', 'Physics'], status: ['present', 'present'] },
      { date: '2024-01-14', courses: ['CS', 'Math'], status: ['present', 'absent'] },
      { date: '2024-01-13', courses: ['Physics'], status: ['present'] },
    ]
  };

  // For teachers/admins - student attendance data
  const studentAttendanceData = [
    {
      id: 1,
      name: 'John Doe',
      rollNumber: 'CS001',
      course: 'Computer Science',
      totalClasses: 37,
      attended: 35,
      percentage: 94.6,
      status: 'excellent'
    },
    {
      id: 2,
      name: 'Jane Smith',
      rollNumber: 'CS002',
      course: 'Computer Science',
      totalClasses: 37,
      attended: 28,
      percentage: 75.7,
      status: 'good'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      rollNumber: 'CS003',
      course: 'Computer Science',
      totalClasses: 37,
      attended: 20,
      percentage: 54.1,
      status: 'poor'
    }
  ];

  // Teacher attendance data for admin
  const teacherAttendanceData = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      employeeId: 'TCH001',
      department: 'Mathematics',
      totalDays: 22,
      attended: 21,
      percentage: 95.5,
      status: 'excellent',
      courses: ['Advanced Mathematics', 'Calculus I']
    },
    {
      id: 2,
      name: 'Prof. Michael Chen',
      employeeId: 'TCH002',
      department: 'Physics',
      totalDays: 22,
      attended: 20,
      percentage: 90.9,
      status: 'excellent',
      courses: ['Physics Fundamentals', 'Physics Lab']
    },
    {
      id: 3,
      name: 'Dr. Emily Davis',
      employeeId: 'TCH003',
      department: 'Computer Science',
      totalDays: 22,
      attended: 18,
      percentage: 81.8,
      status: 'good',
      courses: ['Computer Science Basics']
    }
  ];

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600 bg-green-100';
    if (percentage >= 75) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      excellent: 'bg-green-100 text-green-800',
      good: 'bg-yellow-100 text-yellow-800',
      poor: 'bg-red-100 text-red-800'
    };
    return variants[status as keyof typeof variants] || 'bg-gray-100 text-gray-800';
  };

  const StudentAttendanceView = () => (
    <div className="space-y-6">
      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <UserCheck className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Overall Attendance</p>
                <p className="text-2xl font-bold">{attendanceData.overall.percentage}%</p>
                <p className="text-xs text-green-600">{attendanceData.overall.trend} this month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Classes Attended</p>
                <p className="text-2xl font-bold">{attendanceData.overall.attended}</p>
                <p className="text-xs text-muted-foreground">Out of {attendanceData.overall.totalClasses}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Classes Missed</p>
                <p className="text-2xl font-bold">{attendanceData.overall.totalClasses - attendanceData.overall.attended}</p>
                <p className="text-xs text-muted-foreground">This semester</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Trend</p>
                <p className="text-2xl font-bold">Improving</p>
                <p className="text-xs text-green-600">+5% last week</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Course-wise Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Course-wise Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {attendanceData.courses.map((course) => (
              <div key={course.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">{course.name}</h3>
                  <Badge className={getAttendanceColor(course.percentage)}>
                    {course.percentage}%
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Attended: {course.attended}/{course.totalClasses}</span>
                    <span>Missing: {course.totalClasses - course.attended}</span>
                  </div>
                  <Progress value={course.percentage} />
                  
                  {/* Recent Attendance Pattern */}
                  <div className="flex items-center gap-1 mt-3">
                    <span className="text-xs text-muted-foreground mr-2">Recent:</span>
                    {course.recentAttendance.map((status, index) => (
                      <div
                        key={index}
                        className={`w-3 h-3 rounded-full ${
                          status ? 'bg-green-400' : 'bg-red-400'
                        }`}
                        title={status ? 'Present' : 'Absent'}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Calendar View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Calendar</CardTitle>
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
            <CardTitle>Daily Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attendanceData.daily.map((day, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <p className="font-medium">{new Date(day.date).toLocaleDateString()}</p>
                    <p className="text-sm text-muted-foreground">
                      {day.courses.join(', ')}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    {day.status.map((status, i) => (
                      <Badge
                        key={i}
                        variant={status === 'present' ? 'default' : 'destructive'}
                      >
                        {status === 'present' ? 'P' : 'A'}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const TeacherAdminView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold">
            {attendanceType === 'students' ? 'Student' : 'Teacher'} Attendance Management
          </h3>
          <p className="text-muted-foreground">
            Track and manage {attendanceType === 'students' ? 'student attendance across courses' : 'teacher attendance and presence'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {userRole === 'admin' && (
            <Select value={attendanceType} onValueChange={(value) => setAttendanceType(value as 'students' | 'teachers')}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="students">Students</SelectItem>
                <SelectItem value="teachers">Teachers</SelectItem>
              </SelectContent>
            </Select>
          )}
          <Select value={selectedCourse} onValueChange={setSelectedCourse}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Course" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All {attendanceType === 'students' ? 'Courses' : 'Departments'}</SelectItem>
              <SelectItem value="math">{attendanceType === 'students' ? 'Advanced Mathematics' : 'Mathematics'}</SelectItem>
              <SelectItem value="physics">{attendanceType === 'students' ? 'Physics Fundamentals' : 'Physics'}</SelectItem>
              <SelectItem value="cs">{attendanceType === 'students' ? 'Computer Science' : 'Computer Science'}</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Attendance Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {attendanceType === 'students' ? '85.4%' : '89.4%'}
              </div>
              <p className="text-sm text-muted-foreground">Average Attendance</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {attendanceType === 'students' ? '156' : '89'}
              </div>
              <p className="text-sm text-muted-foreground">
                Total {attendanceType === 'students' ? 'Students' : 'Teachers'}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {attendanceType === 'students' ? '23' : '5'}
              </div>
              <p className="text-sm text-muted-foreground">Below 75%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Student/Teacher List */}
      <Card>
        <CardHeader>
          <CardTitle>
            {attendanceType === 'students' ? 'Student' : 'Teacher'} Attendance Records
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(attendanceType === 'students' ? studentAttendanceData : teacherAttendanceData).map((person) => (
              <div key={person.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                    {attendanceType === 'students' ? (
                      <GraduationCap className="h-5 w-5" />
                    ) : (
                      <Building className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{person.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {attendanceType === 'students' 
                        ? `${person.rollNumber} • ${person.course}`
                        : `${person.employeeId} • ${person.department}`
                      }
                    </p>
                    {attendanceType === 'teachers' && person.courses && (
                      <p className="text-xs text-muted-foreground">
                        Teaching: {person.courses.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-medium">{person.percentage}%</p>
                    <p className="text-sm text-muted-foreground">
                      {person.attended}/{attendanceType === 'students' ? person.totalClasses : person.totalDays}
                    </p>
                  </div>
                  
                  <Badge className={getStatusBadge(person.status)}>
                    {person.status}
                  </Badge>
                  
                  <div className="w-24">
                    <Progress value={person.percentage} />
                  </div>
                  
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Attendance</h2>
          <p className="text-muted-foreground">
            {userRole === 'student' 
              ? 'Track your class attendance and maintain consistency'
              : 'Monitor and manage student attendance records'
            }
          </p>
        </div>
        
        {userRole === 'student' && (
          <div className="flex items-center gap-2">
            <Select value={viewMode} onValueChange={(value) => setViewMode(value as any)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {userRole === 'student' ? <StudentAttendanceView /> : <TeacherAdminView />}
    </div>
  );
}