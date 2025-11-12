import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ChevronLeft, 
  ChevronRight, 
  Video, 
  Play, 
  HelpCircle, 
  Clipboard, 
  FileText,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Plus,
  Award
} from 'lucide-react';

export function EnhancedCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date()); // Current month
  const [createEventOpen, setCreateEventOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Stored events data - these would come from a database in a real app
  const getDateFromToday = (daysFromNow: number) => {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    return date;
  };

  const events = [
    {
      id: 1,
      date: getDateFromToday(0), // Today
      title: 'Advanced Mathematics Live Class',
      type: 'live-class',
      time: '2:00 PM - 3:30 PM',
      instructor: 'Dr. Sarah Johnson',
      course: 'Advanced Mathematics',
      description: 'Topic: Calculus and Integration - Learn advanced integration techniques and their applications.',
      zoomLink: 'https://zoom.us/j/123456789',
      duration: '90 minutes'
    },
    {
      id: 2,
      date: getDateFromToday(0), // Today
      title: 'Physics Quiz - Motion',
      type: 'quiz',
      time: '4:00 PM - 4:45 PM',
      course: 'Physics Fundamentals',
      description: 'Assessment on Newton\'s Laws of Motion and their applications.',
      duration: '45 minutes',
      totalMarks: 50
    },
    {
      id: 3,
      date: getDateFromToday(1), // Tomorrow
      title: 'Computer Science Recorded Lecture',
      type: 'recorded-class',
      time: 'Available all day',
      course: 'Computer Science Basics',
      description: 'Introduction to Data Structures - Arrays and Linked Lists',
      instructor: 'Dr. Emily Davis',
      videoUrl: '/lectures/cs-101-week3'
    },
    {
      id: 4,
      date: getDateFromToday(3), // 3 days from now
      title: 'Mathematics Assignment Due',
      type: 'assignment',
      time: '11:59 PM',
      course: 'Advanced Mathematics',
      description: 'Complete problem set on integration techniques. Submit your solutions before the deadline.',
      instructor: 'Dr. Sarah Johnson',
      totalMarks: 100
    },
    {
      id: 5,
      date: getDateFromToday(5), // 5 days from now
      title: 'Physics Final Test',
      type: 'test',
      time: '10:00 AM - 12:00 PM',
      course: 'Physics Fundamentals',
      description: 'Comprehensive final examination covering all topics from the semester.',
      instructor: 'Prof. Michael Chen',
      duration: '120 minutes',
      totalMarks: 100
    },
    {
      id: 6,
      date: getDateFromToday(7), // 7 days from now
      title: 'CS Live Class',
      type: 'live-class',
      time: '1:00 PM - 2:30 PM',
      instructor: 'Dr. Emily Davis',
      course: 'Computer Science Basics',
      description: 'Interactive session on sorting algorithms and complexity analysis.',
      zoomLink: 'https://zoom.us/j/987654321',
      duration: '90 minutes'
    },
    {
      id: 7,
      date: getDateFromToday(10), // 10 days from now
      title: 'Chemistry Lab Session',
      type: 'live-class',
      time: '3:00 PM - 5:00 PM',
      instructor: 'Dr. Robert Lee',
      course: 'Chemistry Basics',
      description: 'Hands-on laboratory session on chemical reactions.',
      zoomLink: 'https://zoom.us/j/456789123',
      duration: '120 minutes'
    },
    {
      id: 8,
      date: getDateFromToday(14), // 14 days from now
      title: 'English Literature Quiz',
      type: 'quiz',
      time: '11:00 AM - 11:30 AM',
      course: 'English Literature',
      description: 'Quiz on Romantic Era poets and their works.',
      instructor: 'Prof. Jane Smith',
      duration: '30 minutes',
      totalMarks: 30
    }
  ];

  const eventTypes = {
    'live-class': { 
      color: 'bg-blue-500', 
      icon: Video, 
      label: 'Live Class',
      action: 'Join'
    },
    'recorded-class': { 
      color: 'bg-green-500', 
      icon: Play, 
      label: 'Recorded Class',
      action: 'View'
    },
    'quiz': { 
      color: 'bg-yellow-500', 
      icon: HelpCircle, 
      label: 'Quiz',
      action: 'Start'
    },
    'test': { 
      color: 'bg-red-500', 
      icon: Clipboard, 
      label: 'Test',
      action: 'Start'
    },
    'assignment': { 
      color: 'bg-purple-500', 
      icon: FileText, 
      label: 'Assignment',
      action: 'View'
    }
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      event.date.toDateString() === date.toDateString()
    );
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(currentDate.getMonth() - 1);
    } else {
      newDate.setMonth(currentDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="h-32 border border-gray-100"></div>
      );
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const dayEvents = getEventsForDate(date);
      const isToday = date.toDateString() === new Date().toDateString();

      days.push(
        <div 
          key={day} 
          className={`h-32 border border-gray-100 p-2 ${isToday ? 'bg-blue-50' : 'bg-white'}`}
        >
          <div className={`text-sm font-medium mb-2 ${isToday ? 'text-blue-600' : ''}`}>
            {day}
          </div>
          <div className="space-y-1">
            {dayEvents.slice(0, 2).map((event) => {
              const eventType = eventTypes[event.type];
              return (
                <div
                  key={event.id}
                  className={`text-xs p-1 rounded text-white ${eventType.color} cursor-pointer hover:opacity-80 transition-opacity`}
                  title={event.title}
                  onClick={() => setSelectedEvent(event)}
                >
                  <div className="flex items-center gap-1">
                    <eventType.icon className="h-3 w-3" />
                    <span className="truncate">{event.title}</span>
                  </div>
                </div>
              );
            })}
            {dayEvents.length > 2 && (
              <div className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
                +{dayEvents.length - 2} more
              </div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  // Get upcoming events from today onwards
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const upcomingEvents = events
    .filter(event => event.date >= today)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 6);

  const EventDetailsDialog = () => (
    <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
      <DialogContent className="max-w-3xl">
        {selectedEvent && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${eventTypes[selectedEvent.type].color} flex items-center justify-center`}>
                  {React.createElement(eventTypes[selectedEvent.type].icon, { className: 'h-5 w-5 text-white' })}
                </div>
                <div>
                  <div>{selectedEvent.title}</div>
                  <div className="text-sm font-normal text-muted-foreground mt-1">
                    {selectedEvent.course}
                  </div>
                </div>
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Event Information */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Date:</span>
                    <span>{selectedEvent.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Time:</span>
                    <span>{selectedEvent.time}</span>
                  </div>
                  {selectedEvent.duration && (
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Duration:</span>
                      <span>{selectedEvent.duration}</span>
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  {selectedEvent.instructor && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Instructor:</span>
                      <span>{selectedEvent.instructor}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm">
                    <Badge variant="outline" className="w-fit">
                      {eventTypes[selectedEvent.type].label}
                    </Badge>
                  </div>
                  {selectedEvent.totalMarks && (
                    <div className="flex items-center gap-2 text-sm">
                      <Award className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Total Marks:</span>
                      <span>{selectedEvent.totalMarks}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              {selectedEvent.description && (
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedEvent.description}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 border-t pt-4">
                {selectedEvent.type === 'live-class' && selectedEvent.zoomLink && (
                  <Button className="flex-1">
                    <Video className="h-4 w-4 mr-2" />
                    Join Live Class
                  </Button>
                )}
                
                {selectedEvent.type === 'recorded-class' && (
                  <Button className="flex-1">
                    <Play className="h-4 w-4 mr-2" />
                    Watch Recording
                  </Button>
                )}
                
                {selectedEvent.type === 'quiz' && (
                  <Button className="flex-1">
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Start Quiz
                  </Button>
                )}
                
                {selectedEvent.type === 'test' && (
                  <Button className="flex-1">
                    <Clipboard className="h-4 w-4 mr-2" />
                    Start Test
                  </Button>
                )}
                
                {selectedEvent.type === 'assignment' && (
                  <Button className="flex-1">
                    <FileText className="h-4 w-4 mr-2" />
                    View Assignment
                  </Button>
                )}
                
                <Button variant="outline" onClick={() => setSelectedEvent(null)}>
                  Close
                </Button>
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
                  <SelectItem value="cs">Computer Science Basics</SelectItem>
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
            <Textarea placeholder="Event description..." rows={3} />
          </div>

          <div className="flex gap-2">
            <Button className="flex-1">Create Event</Button>
            <Button variant="outline" className="flex-1" onClick={() => setCreateEventOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold">Calendar</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => navigateMonth('prev')}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="text-xl font-semibold min-w-[200px] text-center">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </div>
            <Button variant="outline" onClick={() => navigateMonth('next')}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => {
            setSelectedDate('');
            setCreateEventOpen(true);
          }}>
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
          <Button variant="outline" onClick={goToToday}>Today</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Calendar */}
        <div className="lg:col-span-3">
          <Card>
            <CardContent className="p-0">
              {/* Day headers */}
              <div className="grid grid-cols-7 bg-gray-50">
                {dayNames.map((day) => (
                  <div key={day} className="p-3 text-center font-medium text-sm border-b">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar grid */}
              <div className="grid grid-cols-7">
                {renderCalendarDays()}
              </div>
            </CardContent>
          </Card>

          {/* Event Legend */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-lg">Event Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                {Object.entries(eventTypes).map(([type, config]) => (
                  <div key={type} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${config.color} flex items-center justify-center`}>
                      <config.icon className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm">{config.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Upcoming Events */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <CalendarIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No upcoming events</p>
                </div>
              ) : (
                upcomingEvents.map((event) => {
                  const eventType = eventTypes[event.type];
                  return (
                    <div 
                      key={event.id} 
                      className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => setSelectedEvent(event)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 ${eventType.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                          <eventType.icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm mb-1 truncate">{event.title}</h4>
                          <p className="text-xs text-muted-foreground mb-2 truncate">{event.course}</p>
                          
                          <div className="space-y-1 text-xs text-muted-foreground mb-3">
                            <div className="flex items-center gap-1">
                              <CalendarIcon className="h-3 w-3" />
                              <span>{event.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{event.time}</span>
                            </div>
                            {event.instructor && (
                              <div className="flex items-center gap-1 truncate">
                                <MapPin className="h-3 w-3 flex-shrink-0" />
                                <span className="truncate">{event.instructor}</span>
                              </div>
                            )}
                          </div>
                          
                          <Button size="sm" className="w-full" onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEvent(event);
                          }}>
                            {eventType.action}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <EventDetailsDialog />
      <CreateEventDialog />
    </div>
  );
}