import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  ArrowLeft, 
  Play, 
  Download, 
  FileText, 
  Video, 
  CheckCircle, 
  Clock, 
  MessageSquare,
  Star,
  Users,
  Eye,
  PlayCircle,
  BookOpen,
  HelpCircle,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  SkipBack,
  SkipForward,
  Settings,
  Subtitles,
  MoreVertical,
  Send,
  ExternalLink,
  Award,
  Brain,
  Calendar
} from 'lucide-react';

interface EnhancedCourseDetailProps {
  courseId: number;
  userRole: 'student' | 'teacher' | 'admin';
  onBack: () => void;
}

export function EnhancedCourseDetail({ courseId, userRole, onBack }: EnhancedCourseDetailProps) {
  const [currentVideo, setCurrentVideo] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(45); // Video progress percentage
  
  // Mock course data
  const course = {
    id: courseId,
    title: 'Advanced Mathematics',
    instructor: 'Dr. Sarah Johnson',
    progress: 75,
    lecturesCompleted: 12,
    totalLectures: 16,
    rating: 4.8,
    enrolled: 245,
    description: 'Master advanced mathematical concepts including calculus, linear algebra, and differential equations.',
    duration: '16 weeks',
    level: 'Advanced',
    nextClass: '2024-01-15 10:00 AM',
    lastWatched: 'Limits and Continuity'
  };

  const currentVideoData = {
    id: 1,
    title: 'Introduction to Calculus',
    duration: '45:30',
    description: 'Learn the fundamental concepts of differential calculus including limits, derivatives, and their applications.',
    watchTime: '20:15',
    url: 'sample-video.mp4'
  };

  const studyMaterials = [
    {
      id: 1,
      title: 'Calculus Formulas Cheat Sheet',
      type: 'PDF',
      size: '2.4 MB',
      downloads: 156,
      category: 'Reference'
    },
    {
      id: 2,
      title: 'Practice Problems Set 1',
      type: 'PDF',
      size: '1.8 MB',
      downloads: 142,
      category: 'Practice'
    },
    {
      id: 3,
      title: 'Lecture Slides - Week 1',
      type: 'PPT',
      size: '5.2 MB',
      downloads: 189,
      category: 'Slides'
    },
    {
      id: 4,
      title: 'DPP - Derivatives Practice',
      type: 'PDF',
      size: '3.1 MB',
      downloads: 203,
      category: 'DPP'
    },
    {
      id: 5,
      title: 'Assignment - Week 1',
      type: 'PDF',
      size: '0.8 MB',
      downloads: 87,
      category: 'Assignment'
    }
  ];

  const lectures = [
    {
      id: 1,
      title: 'Introduction to Calculus',
      duration: '45:30',
      completed: true,
      current: true,
      progress: 100
    },
    {
      id: 2,
      title: 'Limits and Continuity',
      duration: '42:18',
      completed: true,
      current: false,
      progress: 100
    },
    {
      id: 3,
      title: 'Derivative Basics',
      duration: '38:47',
      completed: true,
      current: false,
      progress: 100
    },
    {
      id: 4,
      title: 'Chain Rule & Product Rule',
      duration: '35:22',
      completed: false,
      current: false,
      progress: 45
    },
    {
      id: 5,
      title: 'Applications of Derivatives',
      duration: '42:15',
      completed: false,
      current: false,
      progress: 0
    },
    {
      id: 6,
      title: 'Integration Fundamentals',
      duration: '48:56',
      completed: false,
      current: false,
      progress: 0
    }
  ];

  const handleDownload = (materialId: number) => {
    const material = studyMaterials.find(m => m.id === materialId);
    // Simulate download
    console.log(`Downloading: ${material?.title}`);
    alert(`Downloading ${material?.title}...`);
  };

  const handleDownloadAll = () => {
    alert('Downloading all course materials...');
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // Simulate sending message to teacher
      console.log('Message sent:', chatMessage);
      setChatMessage('');
      setShowChatModal(false);
      alert('Message sent to teacher!');
    }
  };

  const handleStartQuiz = () => {
    setShowQuizModal(false);
    alert('Starting practice quiz...');
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Reference': return <BookOpen className="h-4 w-4" />;
      case 'Practice': return <HelpCircle className="h-4 w-4" />;
      case 'Slides': return <FileText className="h-4 w-4" />;
      case 'DPP': return <Award className="h-4 w-4" />;
      case 'Assignment': return <Calendar className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Reference': return 'bg-blue-100 text-blue-600';
      case 'Practice': return 'bg-green-100 text-green-600';
      case 'Slides': return 'bg-purple-100 text-purple-600';
      case 'DPP': return 'bg-orange-100 text-orange-600';
      case 'Assignment': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
        <div className="flex items-center gap-4">
          {userRole === 'student' && (
            <>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <Progress value={course.progress} className="w-32" />
                  <span className="text-sm font-medium">{course.progress}% Complete</span>
                </div>
              </div>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Brain className="h-4 w-4 mr-2" />
                AI Tutor
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Course Info Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
              <div className="flex items-center gap-4 text-muted-foreground mb-4">
                <span>by {course.instructor}</span>
                <Badge variant="outline">{course.level}</Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{course.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{course.enrolled} students</span>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">{course.description}</p>
              
              {userRole === 'student' && (
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Video className="h-4 w-4 text-blue-600" />
                    <span>Last watched: {course.lastWatched}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-green-600" />
                    <span>Next class: {course.nextClass}</span>
                  </div>
                </div>
              )}
            </div>
            <Avatar className="w-16 h-16">
              <AvatarFallback className="text-xl">SJ</AvatarFallback>
            </Avatar>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content - Video Player and Materials */}
        <div className="lg:col-span-2 space-y-6">
          {/* Enhanced Video Player */}
          <Card>
            <CardContent className="p-0">
              <div className="relative bg-black aspect-video rounded-t-lg">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <PlayCircle className="h-16 w-16 mx-auto mb-4 opacity-80" />
                    <h3 className="text-xl font-semibold mb-2">Video Player</h3>
                    <p className="text-sm opacity-80">Playing: {currentVideoData.title}</p>
                    <p className="text-sm opacity-80">Duration: {currentVideoData.duration}</p>
                  </div>
                </div>
                
                {/* Video Controls Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <div className="flex items-center gap-3">
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="text-white hover:bg-white/20"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                      <SkipBack className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                      <SkipForward className="h-4 w-4" />
                    </Button>
                    <div className="flex-1 mx-4">
                      <Progress value={currentProgress} className="bg-white/20" />
                    </div>
                    <span className="text-sm text-white">{currentVideoData.watchTime} / {currentVideoData.duration}</span>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="text-white hover:bg-white/20"
                      onClick={() => setIsMuted(!isMuted)}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                      <Subtitles className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                      <Settings className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                      <Maximize className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">{currentVideoData.title}</h3>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Open in New Tab
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{currentVideoData.description}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Progress: {currentProgress}% watched</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Study Materials */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Study Materials
                </CardTitle>
                <Button onClick={handleDownloadAll} size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {studyMaterials.map((material) => (
                <div key={material.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getCategoryColor(material.category)}`}>
                      {getCategoryIcon(material.category)}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{material.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">{material.category}</Badge>
                        <span>{material.type}</span>
                        <span>{material.size}</span>
                        <span>{material.downloads} downloads</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-3 w-3 mr-1" />
                      Preview
                    </Button>
                    <Button size="sm" onClick={() => handleDownload(material.id)}>
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Sidebar */}
        <div className="space-y-6">
          {/* Course Content with Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Course Content
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {lectures.filter(l => l.completed).length} of {lectures.length} lectures completed
              </p>
            </CardHeader>
            <CardContent className="space-y-2">
              {lectures.map((lecture) => (
                <div 
                  key={lecture.id}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    lecture.current ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setCurrentVideo(lecture.id)}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    lecture.completed ? 'bg-green-100' : 
                    lecture.current ? 'bg-blue-100' : 'bg-gray-100'
                  }`}>
                    {lecture.completed ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <PlayCircle className={`h-4 w-4 ${
                        lecture.current ? 'text-blue-600' : 'text-gray-400'
                      }`} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-medium text-sm ${
                      lecture.current ? 'text-blue-600' : ''
                    }`}>
                      {lecture.title}
                    </h4>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-muted-foreground">{lecture.duration}</p>
                      {lecture.progress > 0 && lecture.progress < 100 && (
                        <div className="flex items-center gap-1">
                          <Progress value={lecture.progress} className="w-16 h-1" />
                          <span className="text-xs text-muted-foreground">{lecture.progress}%</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Enhanced Quick Actions - Only for Students */}
          {userRole === 'student' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Dialog open={showChatModal} onOpenChange={setShowChatModal}>
                  <DialogTrigger asChild>
                    <Button className="w-full justify-start" variant="outline">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Ask Teacher
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Ask Teacher</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Textarea
                        placeholder="Type your question here..."
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        rows={4}
                      />
                      <div className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => setShowChatModal(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleSendMessage}>
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                <Button className="w-full justify-start" variant="outline" onClick={handleDownloadAll}>
                  <Download className="h-4 w-4 mr-2" />
                  Download All Notes
                </Button>

                <Dialog open={showQuizModal} onOpenChange={setShowQuizModal}>
                  <DialogTrigger asChild>
                    <Button className="w-full justify-start" variant="outline">
                      <HelpCircle className="h-4 w-4 mr-2" />
                      Take Practice Quiz
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Practice Quiz</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <p>Ready to test your knowledge on "{currentVideoData.title}"?</p>
                      <p className="text-sm text-muted-foreground">
                        This quiz contains 10 questions and should take about 15 minutes to complete.
                      </p>
                      <div className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => setShowQuizModal(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleStartQuiz}>
                          <Award className="h-4 w-4 mr-2" />
                          Start Quiz
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                <Button className="w-full justify-start bg-purple-600 hover:bg-purple-700 text-white">
                  <Brain className="h-4 w-4 mr-2" />
                  AI Study Assistant
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Enhanced Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Your Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{course.progress}%</div>
                <p className="text-sm text-muted-foreground">Course Completion</p>
              </div>
              <Progress value={course.progress} className="w-full" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Lectures Completed</span>
                  <span className="font-medium">{course.lecturesCompleted}/{course.totalLectures}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Study Time</span>
                  <span className="font-medium">24h 35m</span>
                </div>
                <div className="flex justify-between">
                  <span>Average Quiz Score</span>
                  <span className="font-medium text-green-600">87%</span>
                </div>
                <div className="flex justify-between">
                  <span>Next Milestone</span>
                  <span className="font-medium text-blue-600">80% Completion</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}