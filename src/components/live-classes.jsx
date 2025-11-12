import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Video, 
  Clock, 
  Users, 
  Calendar as CalendarIcon, 
  Plus, 
  Play, 
  Settings,
  Link,
  Copy,
  Edit,
  Trash2,
  UserCheck,
  MessageSquare
} from 'lucide-react';

interface LiveClassesProps {
  userRole: 'student' | 'teacher' | 'admin';
}

export function LiveClasses({ userRole }: LiveClassesProps) {
  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [attendanceData, setAttendanceData] = useState<any>({});

  // Mock live classes data
  const liveClasses = [
    {
      id: 1,
      title: 'Advanced Mathematics - Calculus',
      instructor: 'Dr. Sarah Johnson',
      course: 'Advanced Mathematics',
      scheduledTime: '2024-01-15T14:00:00',
      duration: 60,
      status: 'live',
      participants: 45,
      maxParticipants: 50,
      meetingId: 'meet-math-calc-001',
      zoomLink: 'https://zoom.us/j/123456789',
      zoomPassword: 'math123',
      description: 'Deep dive into integration techniques and applications'
    },
    {
      id: 2,
      title: 'Physics Lab - Thermodynamics',
      instructor: 'Prof. Michael Chen',
      course: 'Physics Fundamentals',
      scheduledTime: '2024-01-16T10:00:00',
      duration: 90,
      status: 'scheduled',
      participants: 0,
      maxParticipants: 30,
      meetingId: 'meet-phys-thermo-002',
      zoomLink: 'https://zoom.us/j/987654321',
      zoomPassword: 'physics456',
      description: 'Hands-on experiments with heat transfer'
    },
    {
      id: 3,
      title: 'Computer Science - Data Structures',
      instructor: 'Dr. Emily Davis',
      course: 'Computer Science Basics',
      scheduledTime: '2024-01-14T16:00:00',
      duration: 75,
      status: 'completed',
      participants: 38,
      maxParticipants: 40,
      meetingId: 'meet-cs-ds-003',
      zoomLink: 'https://zoom.us/j/456789123',
      zoomPassword: 'cs789',
      description: 'Arrays, linked lists, and algorithm analysis'
    }
  ];

  const upcomingClasses = liveClasses.filter(cls => cls.status === 'scheduled');
  const currentClasses = liveClasses.filter(cls => cls.status === 'live');
  const pastClasses = liveClasses.filter(cls => cls.status === 'completed');

  const joinClass = (classData: any) => {
    // In a real implementation, this would integrate with Zoom API
    window.open(classData.zoomLink, '_blank');
    
    // Mock attendance marking for teachers
    if (userRole === 'teacher') {
      setAttendanceData({
        ...attendanceData,
        [classData.id]: {
          present: [],
          absent: [],
          total: classData.participants
        }
      });
    }
  };

  const createClass = (formData: any) => {
    // In a real implementation, this would create a Zoom meeting and save to database
    console.log('Creating class:', formData);
    setShowCreateDialog(false);
  };

  const markAttendance = (classId: number, studentId: string, status: 'present' | 'absent') => {
    // Mock attendance marking functionality
    console.log(`Marking ${studentId} as ${status} for class ${classId}`);
  };

  const CreateClassDialog = () => (
    <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create Live Class</DialogTitle>
          <DialogDescription>
            Schedule a new live class session with Zoom integration for your students.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Class Title</Label>
              <Input id="title" placeholder="e.g., Advanced Mathematics - Integration" />
            </div>
            <div>
              <Label htmlFor="course">Course</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="math">Advanced Mathematics</SelectItem>
                  <SelectItem value="physics">Physics Fundamentals</SelectItem>
                  <SelectItem value="cs">Computer Science Basics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Input id="time" type="time" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Input id="duration" type="number" placeholder="60" />
            </div>
            <div>
              <Label htmlFor="maxParticipants">Max Participants</Label>
              <Input id="maxParticipants" type="number" placeholder="50" />
            </div>
          </div>
          
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              placeholder="Brief description of the class content..." 
              rows={3}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="zoomLink">Zoom Meeting Link</Label>
              <Input id="zoomLink" placeholder="https://zoom.us/j/123456789" />
            </div>
            <div>
              <Label htmlFor="zoomPassword">Meeting Password</Label>
              <Input id="zoomPassword" placeholder="Enter password" />
            </div>
          </div>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => createClass({})}>
              Create Class
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const ClassCard = ({ classData, showActions = true }: any) => (
    <Card className={`hover:shadow-lg transition-shadow ${
      classData.status === 'live' ? 'border-red-200 bg-red-50' : 
      classData.status === 'scheduled' ? 'border-blue-200 bg-blue-50' : 
      'border-gray-200'
    }`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{classData.title}</h3>
            <p className="text-sm text-muted-foreground mb-2">{classData.instructor}</p>
            <p className="text-sm text-muted-foreground mb-3">{classData.description}</p>
          </div>
          <Badge variant={
            classData.status === 'live' ? 'destructive' :
            classData.status === 'scheduled' ? 'default' :
            'outline'
          }>
            {classData.status === 'live' ? 'LIVE' : classData.status.toUpperCase()}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
            <span>{new Date(classData.scheduledTime).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{new Date(classData.scheduledTime).toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{classData.participants}/{classData.maxParticipants} participants</span>
          </div>
          <div className="flex items-center gap-2">
            <Video className="h-4 w-4 text-muted-foreground" />
            <span>{classData.duration} minutes</span>
          </div>
        </div>

        {userRole === 'teacher' && classData.zoomLink && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">Zoom Link:</span>
                <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(classData.zoomLink)}>
                  <Copy className="h-3 w-3 mr-1" />
                  Copy
                </Button>
              </div>
              <p className="text-xs text-muted-foreground break-all">{classData.zoomLink}</p>
              {classData.zoomPassword && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Password:</span>
                    <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(classData.zoomPassword)}>
                      <Copy className="h-3 w-3 mr-1" />
                      Copy
                    </Button>
                  </div>
                  <p className="text-xs font-mono">{classData.zoomPassword}</p>
                </>
              )}
            </div>
          </div>
        )}

        {showActions && (
          <div className="flex gap-2">
            {classData.status === 'live' && (
              <Button 
                onClick={() => joinClass(classData)}
                className="flex-1"
              >
                <Play className="h-4 w-4 mr-2" />
                Join Live Class
              </Button>
            )}
            
            {classData.status === 'scheduled' && (
              <>
                {userRole === 'student' ? (
                  <Button 
                    variant="outline" 
                    onClick={() => joinClass(classData)}
                    className="flex-1"
                  >
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    Add to Calendar
                  </Button>
                ) : (
                  <Button 
                    onClick={() => joinClass(classData)}
                    className="flex-1"
                  >
                    <Video className="h-4 w-4 mr-2" />
                    Start Class
                  </Button>
                )}
              </>
            )}

            {userRole === 'teacher' && (
              <>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Copy className="h-4 w-4" />
                </Button>
                {classData.status === 'live' && (
                  <Button variant="outline" size="sm">
                    <UserCheck className="h-4 w-4" />
                  </Button>
                )}
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );

  const AttendancePanel = ({ classData }: any) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserCheck className="h-5 w-5" />
          Mark Attendance - {classData.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Mock student list for attendance */}
          {[
            { id: '1', name: 'John Doe', status: null },
            { id: '2', name: 'Jane Smith', status: 'present' },
            { id: '3', name: 'Mike Johnson', status: 'absent' },
            { id: '4', name: 'Sarah Wilson', status: null },
          ].map((student) => (
            <div key={student.id} className="flex items-center justify-between p-3 border rounded">
              <span className="font-medium">{student.name}</span>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant={student.status === 'present' ? 'default' : 'outline'}
                  onClick={() => markAttendance(classData.id, student.id, 'present')}
                >
                  Present
                </Button>
                <Button 
                  size="sm" 
                  variant={student.status === 'absent' ? 'destructive' : 'outline'}
                  onClick={() => markAttendance(classData.id, student.id, 'absent')}
                >
                  Absent
                </Button>
              </div>
            </div>
          ))}
        </div>
        <Button className="w-full mt-4">
          Save Attendance
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Live Classes</h2>
          <p className="text-muted-foreground">
            {userRole === 'student' 
              ? 'Join live classes and interactive sessions'
              : 'Manage and conduct live classes with students'
            }
          </p>
        </div>
        {userRole === 'teacher' && (
          <div className="flex gap-2">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Live Class
            </Button>
          </div>
        )}
      </div>

      {/* Live Classes Now */}
      {currentClasses.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4 text-red-600">🔴 Live Now</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentClasses.map((classData) => (
              <ClassCard key={classData.id} classData={classData} />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Classes */}
      <div>
        <h3 className="text-xl font-semibold mb-4">📅 Upcoming Classes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingClasses.map((classData) => (
            <ClassCard key={classData.id} classData={classData} />
          ))}
        </div>
      </div>

      {/* Past Classes */}
      <div>
        <h3 className="text-xl font-semibold mb-4">📚 Past Classes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pastClasses.map((classData) => (
            <ClassCard key={classData.id} classData={classData} showActions={false} />
          ))}
        </div>
      </div>

      {/* Attendance Panel for Teachers */}
      {userRole === 'teacher' && selectedClass && (
        <AttendancePanel classData={selectedClass} />
      )}

      {/* Create Class Dialog */}
      <CreateClassDialog />
    </div>
  );
}