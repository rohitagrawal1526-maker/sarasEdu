import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Video, 
  Play, 
  FileText, 
  Award, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Users, 
  Eye, 
  Calendar as CalendarIcon,
  Filter,
  Download,
  Bell,
  AlertTriangle,
  BookOpen,
  Brain,
  Zap,
  Settings
} from 'lucide-react';

interface CalendarEvent {
  id: string;
  title: string;
  type: 'live-class' | 'recorded-class' | 'quiz' | 'test' | 'assignment' | 'announcement';
  date: string;
  time: string;
  duration?: number;
  course: string;
  instructor?: string;
  description?: string;
  attendees?: number;
  status?: 'upcoming' | 'ongoing' | 'completed';
  attendance?: { present: number; absent: number; total: number };
  submissions?: number;
  maxSubmissions?: number;
  grade?: string;
  zoomLink?: string;
}

interface AttendanceRecord {
  studentId: string;
  studentName: string;
  status: 'present' | 'absent' | 'late';
  joinTime?: string;
  leaveTime?: string;
  duration?: number;
}

interface AdvancedCalendarProps {
  userRole: 'student' | 'teacher' | 'admin';
  userId: string;
}

export function AdvancedCalendar({ userRole, userId }: AdvancedCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [createEventOpen, setCreateEventOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('all');

  // Stored events data - these would come from a database in a real app
  const getTodayDate = () => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  };

  const events: CalendarEvent[] = [
    {
      id: '1',
      title: 'Advanced Mathematics Lecture',
      type: 'live-class',
      date: getTodayDate(),
      time: '10:00',
      duration: 90,
      course: 'Advanced Mathematics',
      instructor: 'Dr. Sarah Johnson',
      description: 'Calculus and Integration concepts - Learn advanced integration techniques and their real-world applications.',
      attendees: 45,
      status: 'upcoming',
      zoomLink: 'https://zoom.us/j/123456789'
    },
    {
      id: '2',
      title: 'Physics Mid-term Exam',
      type: 'test',
      date: getTodayDate(),
      time: '14:00',
      duration: 120,
      course: 'Physics Fundamentals',
      instructor: 'Prof. Michael Chen',
      description: 'Comprehensive test covering chapters 1-5 including mechanics, thermodynamics, and electromagnetism.',
      attendees: 38,
      status: 'upcoming'
    },
    {
      id: '3',
      title: 'Chemistry Quiz 3',
      type: 'quiz',
      date: (() => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
      })(),
      time: '11:00',
      duration: 30,
      course: 'Chemistry Basics',
      instructor: 'Dr. Emily Davis',
      description: 'Quick quiz on organic compounds and their properties.',
      attendees: 42,
      status: 'upcoming'
    },
    {
      id: '4',
      title: 'Math Assignment Due',
      type: 'assignment',
      date: (() => {
        const future = new Date();
        future.setDate(future.getDate() + 2);
        return `${future.getFullYear()}-${String(future.getMonth() + 1).padStart(2, '0')}-${String(future.getDate()).padStart(2, '0')}`;
      })(),
      time: '23:59',
      course: 'Advanced Mathematics',
      instructor: 'Dr. Sarah Johnson',
      description: 'Problem Set 5 - Integration techniques. Complete all exercises and submit before the deadline.',
      submissions: 35,
      maxSubmissions: 45,
      status: 'upcoming'
    },
    {
      id: '5',
      title: 'CS Live Class - Data Structures',
      type: 'live-class',
      date: (() => {
        const future = new Date();
        future.setDate(future.getDate() + 3);
        return `${future.getFullYear()}-${String(future.getMonth() + 1).padStart(2, '0')}-${String(future.getDate()).padStart(2, '0')}`;
      })(),
      time: '15:00',
      duration: 90,
      course: 'Computer Science Basics',
      instructor: 'Dr. Emily Davis',
      description: 'Interactive session on sorting algorithms and time complexity analysis.',
      attendees: 50,
      status: 'upcoming',
      zoomLink: 'https://zoom.us/j/987654321'
    },
    {
      id: '6',
      title: 'English Literature Assignment',
      type: 'assignment',
      date: (() => {
        const future = new Date();
        future.setDate(future.getDate() + 5);
        return `${future.getFullYear()}-${String(future.getMonth() + 1).padStart(2, '0')}-${String(future.getDate()).padStart(2, '0')}`;
      })(),
      time: '23:59',
      course: 'English Literature',
      instructor: 'Prof. Jane Smith',
      description: 'Essay on Romantic Era poetry - Analyze the works of Wordsworth and Coleridge.',
      submissions: 28,
      maxSubmissions: 40,
      status: 'upcoming'
    },
    {
      id: '7',
      title: 'Biology Lab Session',
      type: 'live-class',
      date: (() => {
        const future = new Date();
        future.setDate(future.getDate() + 7);
        return `${future.getFullYear()}-${String(future.getMonth() + 1).padStart(2, '0')}-${String(future.getDate()).padStart(2, '0')}`;
      })(),
      time: '13:00',
      duration: 120,
      course: 'Biology Fundamentals',
      instructor: 'Dr. Robert Lee',
      description: 'Hands-on laboratory session on cell structure and microscopy.',
      attendees: 35,
      status: 'upcoming',
      zoomLink: 'https://zoom.us/j/456789123'
    },
    {
      id: '8',
      title: 'New Course Materials Available',
      type: 'announcement',
      date: (() => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        return `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
      })(),
      time: '09:00',
      course: 'All Courses',
      instructor: 'Admin',
      description: 'Updated course materials and study resources are now available in the library.',
      status: 'completed'
    }
  ];

  // Mock attendance data
  const attendanceData: AttendanceRecord[] = [
    { studentId: '1', studentName: 'Alice Johnson', status: 'present', joinTime: '10:02', leaveTime: '11:28', duration: 86 },
    { studentId: '2', studentName: 'Bob Smith', status: 'present', joinTime: '10:05', leaveTime: '11:30', duration: 85 },
    { studentId: '3', studentName: 'Carol Davis', status: 'late', joinTime: '10:15', leaveTime: '11:30', duration: 75 },
    { studentId: '4', studentName: 'David Wilson', status: 'absent' },
    { studentId: '5', studentName: 'Emma Brown', status: 'present', joinTime: '10:01', leaveTime: '11:30', duration: 89 }
  ];

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'live-class': return 'bg-green-500';
      case 'recorded-class': return 'bg-blue-500';
      case 'quiz': return 'bg-yellow-500';
      case 'test': return 'bg-orange-500';
      case 'assignment': return 'bg-red-500';
      case 'announcement': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'live-class': return <Video className="h-3 w-3" />;
      case 'recorded-class': return <Play className="h-3 w-3" />;
      case 'quiz': return <Brain className="h-3 w-3" />;
      case 'test': return <Award className="h-3 w-3" />;
      case 'assignment': return <FileText className="h-3 w-3" />;
      case 'announcement': return <Bell className="h-3 w-3" />;
      default: return <CalendarIcon className="h-3 w-3" />;
    }
  };

  const filteredEvents = events.filter(event => 
    filterType === 'all' || event.type === filterType
  );

  const EventDetailsDialog = () => (
    <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        {selectedEvent && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded-full ${getEventTypeColor(selectedEvent.type)}`}></div>
                {selectedEvent.title}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Event Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Event Details</h4>
                  <div className="space-y-1 text-sm">
                    <p><strong>Type:</strong> {selectedEvent.type.replace('-', ' ')}</p>
                    <p><strong>Course:</strong> {selectedEvent.course}</p>
                    <p><strong>Date:</strong> {selectedEvent.date}</p>
                    <p><strong>Time:</strong> {selectedEvent.time}</p>
                    {selectedEvent.duration && (
                      <p><strong>Duration:</strong> {selectedEvent.duration} minutes</p>
                    )}
                    {selectedEvent.instructor && (
                      <p><strong>Instructor:</strong> {selectedEvent.instructor}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold">Statistics</h4>
                  <div className="space-y-1 text-sm">
                    {selectedEvent.attendees && (
                      <p><strong>Expected Attendees:</strong> {selectedEvent.attendees}</p>
                    )}
                    {selectedEvent.attendance && (
                      <>
                        <p><strong>Present:</strong> {selectedEvent.attendance.present}</p>
                        <p><strong>Absent:</strong> {selectedEvent.attendance.absent}</p>
                        <p><strong>Attendance Rate:</strong> {Math.round((selectedEvent.attendance.present / selectedEvent.attendance.total) * 100)}%</p>
                      </>
                    )}
                    {selectedEvent.submissions && selectedEvent.maxSubmissions && (
                      <p><strong>Submissions:</strong> {selectedEvent.submissions}/{selectedEvent.maxSubmissions}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}
              {selectedEvent.description && (
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedEvent.description}</p>
                </div>
              )}

              {/* Attendance List for Teachers/Admin */}
              {(userRole === 'teacher' || userRole === 'admin') && selectedEvent.type === 'live-class' && (
                <div>
                  <h4 className="font-semibold mb-3">Attendance Details</h4>
                  <div className="border rounded-lg">
                    <div className="grid grid-cols-4 gap-4 p-3 border-b bg-muted font-medium text-sm">
                      <span>Student Name</span>
                      <span>Status</span>
                      <span>Join Time</span>
                      <span>Duration</span>
                    </div>
                    {attendanceData.map((record, index) => (
                      <div key={index} className="grid grid-cols-4 gap-4 p-3 border-b last:border-b-0 text-sm">
                        <span>{record.studentName}</span>
                        <Badge variant={
                          record.status === 'present' ? 'default' :
                          record.status === 'late' ? 'secondary' : 'destructive'
                        } className="w-fit">
                          {record.status === 'present' && <CheckCircle className="h-3 w-3 mr-1" />}
                          {record.status === 'absent' && <XCircle className="h-3 w-3 mr-1" />}
                          {record.status === 'late' && <Clock className="h-3 w-3 mr-1" />}
                          {record.status}
                        </Badge>
                        <span>{record.joinTime || '-'}</span>
                        <span>{record.duration ? `${record.duration} min` : '-'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2">
                {selectedEvent.type === 'live-class' && selectedEvent.zoomLink && (
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Video className="h-4 w-4 mr-2" />
                    Join Live Class
                  </Button>
                )}
                
                {selectedEvent.type === 'recorded-class' && (
                  <Button variant="outline">
                    <Play className="h-4 w-4 mr-2" />
                    Watch Recording
                  </Button>
                )}
                
                {(selectedEvent.type === 'quiz' || selectedEvent.type === 'test') && (
                  <Button>
                    <Award className="h-4 w-4 mr-2" />
                    Start {selectedEvent.type}
                  </Button>
                )}
                
                {selectedEvent.type === 'assignment' && (
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    View Assignment
                  </Button>
                )}

                {(userRole === 'teacher' || userRole === 'admin') && (
                  <>
                    <Button variant="outline">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </Button>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );

  const CreateEventDialog = () => (
    <Dialog open={createEventOpen} onOpenChange={setCreateEventOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Event</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Event Title</Label>
              <Input placeholder="Enter event title" />
            </div>
            <div>
              <Label>Event Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="live-class">Live Class</SelectItem>
                  <SelectItem value="recorded-class">Recorded Class</SelectItem>
                  <SelectItem value="quiz">Quiz</SelectItem>
                  <SelectItem value="test">Test</SelectItem>
                  <SelectItem value="assignment">Assignment</SelectItem>
                  <SelectItem value="announcement">Announcement</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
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
            <div>
              <Label>Duration (minutes)</Label>
              <Input type="number" placeholder="90" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Date</Label>
              <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
            </div>
            <div>
              <Label>Time</Label>
              <Input type="time" />
            </div>
          </div>

          <div>
            <Label>Description</Label>
            <Textarea placeholder="Event description..." />
          </div>

          <div className="flex gap-2">
            <Button className="flex-1">Create Event</Button>
            <Button variant="outline" className="flex-1">Save Draft</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const CalendarGrid = () => {
    const today = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 border border-gray-200"></div>);
    }

    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayEvents = filteredEvents.filter(event => event.date === dateStr);
      const isToday = today.toDateString() === new Date(year, month, day).toDateString();

      days.push(
        <div 
          key={day} 
          className={`h-24 border border-gray-200 p-1 ${isToday ? 'bg-blue-50' : ''}`}
        >
          <div className={`text-sm font-medium mb-1 ${isToday ? 'text-blue-600' : ''}`}>
            {day}
          </div>
          <div className="space-y-1">
            {dayEvents.slice(0, 2).map((event) => (
              <div
                key={event.id}
                className={`text-xs p-1 rounded cursor-pointer text-white ${getEventTypeColor(event.type)} hover:opacity-90 transition-opacity`}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="flex items-center gap-1">
                  {getEventTypeIcon(event.type)}
                  <span className="truncate">{event.title}</span>
                </div>
              </div>
            ))}
            {dayEvents.length > 2 && (
              <div className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
                +{dayEvents.length - 2} more
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-7 gap-0">
        {/* Day headers */}
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="h-10 border border-gray-200 bg-gray-50 flex items-center justify-center font-medium text-sm">
            {day}
          </div>
        ))}
        {days}
      </div>
    );
  };

  const WeekView = () => {
    const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    return (
      <div className="space-y-4">
        {weekDays.map((day, index) => {
          const dateStr = `2024-01-${String(22 + index).padStart(2, '0')}`;
          const dayEvents = filteredEvents.filter(event => event.date === dateStr);
          
          return (
            <Card key={day}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{day} - Jan {22 + index}</CardTitle>
              </CardHeader>
              <CardContent>
                {dayEvents.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No events scheduled</p>
                ) : (
                  <div className="space-y-2">
                    {dayEvents.map((event) => (
                      <div
                        key={event.id}
                        className="flex items-center gap-3 p-3 border rounded cursor-pointer hover:bg-gray-50"
                        onClick={() => setSelectedEvent(event)}
                      >
                        <div className={`w-4 h-4 rounded-full ${getEventTypeColor(event.type)}`}></div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            {getEventTypeIcon(event.type)}
                            <span className="font-medium">{event.title}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{event.time} • {event.course}</p>
                        </div>
                        <Badge variant="outline">{event.type.replace('-', ' ')}</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  const DayView = () => {
    const dateStr = '2024-01-25'; // Today's events
    const todayEvents = filteredEvents.filter(event => event.date === dateStr);
    
    return (
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold">January 25, 2024</h3>
          <p className="text-muted-foreground">Thursday</p>
        </div>
        
        {todayEvents.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-medium mb-2">No events today</h3>
              <p className="text-muted-foreground">Enjoy your free day!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {todayEvents.map((event) => (
              <Card key={event.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedEvent(event)}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-6 h-6 rounded-full ${getEventTypeColor(event.type)} flex items-center justify-center text-white`}>
                      {getEventTypeIcon(event.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{event.title}</h4>
                        <Badge variant="outline">{event.type.replace('-', ' ')}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {event.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          {event.course}
                        </span>
                        {event.attendees && (
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {event.attendees} students
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Calendar & Schedule</h2>
          <p className="text-muted-foreground">Manage your classes, tests, and assignments • Click events to view details</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => {
            setSelectedDate('');
            setCreateEventOpen(true);
          }}>
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => {
              const newDate = new Date(currentDate);
              if (view === 'month') {
                newDate.setMonth(newDate.getMonth() - 1);
              } else if (view === 'week') {
                newDate.setDate(newDate.getDate() - 7);
              } else {
                newDate.setDate(newDate.getDate() - 1);
              }
              setCurrentDate(newDate);
            }}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <h3 className="text-xl font-semibold min-w-[200px] text-center">
              {view === 'month' && currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              {view === 'week' && 'Week of Jan 22, 2024'}
              {view === 'day' && 'January 25, 2024'}
            </h3>
            
            <Button variant="outline" size="sm" onClick={() => {
              const newDate = new Date(currentDate);
              if (view === 'month') {
                newDate.setMonth(newDate.getMonth() + 1);
              } else if (view === 'week') {
                newDate.setDate(newDate.getDate() + 7);
              } else {
                newDate.setDate(newDate.getDate() + 1);
              }
              setCurrentDate(newDate);
            }}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
            Today
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Events</SelectItem>
              <SelectItem value="live-class">Live Classes</SelectItem>
              <SelectItem value="recorded-class">Recorded Classes</SelectItem>
              <SelectItem value="quiz">Quizzes</SelectItem>
              <SelectItem value="test">Tests</SelectItem>
              <SelectItem value="assignment">Assignments</SelectItem>
              <SelectItem value="announcement">Announcements</SelectItem>
            </SelectContent>
          </Select>

          <Tabs value={view} onValueChange={(value) => setView(value as 'month' | 'week' | 'day')}>
            <TabsList>
              <TabsTrigger value="month">Month</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="day">Day</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-sm">
        <span className="font-medium">Event Types:</span>
        {[
          { type: 'live-class', label: 'Live Classes', icon: '🟢' },
          { type: 'recorded-class', label: 'Recorded Classes', icon: '🔵' },
          { type: 'quiz', label: 'Quizzes', icon: '🟡' },
          { type: 'test', label: 'Tests', icon: '🟠' },
          { type: 'assignment', label: 'Assignments', icon: '🔴' },
          { type: 'announcement', label: 'Announcements', icon: '🟣' }
        ].map((item) => (
          <div key={item.type} className="flex items-center gap-1">
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Calendar Content */}
      <Card>
        <CardContent className="p-6">
          {view === 'month' && <CalendarGrid />}
          {view === 'week' && <WeekView />}
          {view === 'day' && <DayView />}
        </CardContent>
      </Card>

      <EventDetailsDialog />
      <CreateEventDialog />
    </div>
  );
}