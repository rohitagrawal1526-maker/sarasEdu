import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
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
  HelpCircle
} from 'lucide-react';

interface CourseDetailProps {
  courseId: number;
  onBack: () => void;
}

export function CourseDetail({ courseId, onBack }: CourseDetailProps) {
  const [currentVideo, setCurrentVideo] = useState(1);
  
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
    level: 'Advanced'
  };

  const currentVideoData = {
    id: 1,
    title: 'Introduction to Calculus',
    duration: '24:35',
    description: 'Learn the fundamental concepts of differential calculus including limits, derivatives, and their applications.',
    watchTime: '18:24'
  };

  const learningMaterials = [
    {
      id: 1,
      title: 'Calculus Notes - Chapter 1',
      type: 'PDF',
      size: '2.4 MB',
      downloads: 156
    },
    {
      id: 2,
      title: 'Practice Problems Set 1',
      type: 'PDF',
      size: '1.8 MB',
      downloads: 142
    },
    {
      id: 3,
      title: 'Lecture Slides - Derivatives',
      type: 'PPT',
      size: '5.2 MB',
      downloads: 189
    },
    {
      id: 4,
      title: 'Formula Sheet',
      type: 'PDF',
      size: '0.8 MB',
      downloads: 203
    }
  ];

  const lectures = [
    {
      id: 1,
      title: 'Introduction to Calculus',
      duration: '24:35',
      completed: true,
      current: true
    },
    {
      id: 2,
      title: 'Limits and Continuity',
      duration: '32:18',
      completed: true,
      current: false
    },
    {
      id: 3,
      title: 'Derivative Basics',
      duration: '28:47',
      completed: true,
      current: false
    },
    {
      id: 4,
      title: 'Chain Rule & Product Rule',
      duration: '35:22',
      completed: false,
      current: false
    },
    {
      id: 5,
      title: 'Applications of Derivatives',
      duration: '42:15',
      completed: false,
      current: false
    },
    {
      id: 6,
      title: 'Integration Fundamentals',
      duration: '38:56',
      completed: false,
      current: false
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="flex items-center gap-2">
              <Progress value={course.progress} className="w-32" />
              <span className="text-sm font-medium">{course.progress}% Complete</span>
            </div>
          </div>
          <Button className="bg-purple-600 hover:bg-purple-700">
            <MessageSquare className="h-4 w-4 mr-2" />
            AI Tutor
          </Button>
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
              <p className="text-muted-foreground">{course.description}</p>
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
          {/* Video Player */}
          <Card>
            <CardContent className="p-0">
              <div className="relative bg-black aspect-video rounded-t-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <PlayCircle className="h-16 w-16 mx-auto mb-4 opacity-80" />
                  <h3 className="text-xl font-semibold mb-2">{currentVideoData.title}</h3>
                  <p className="text-sm opacity-80">Duration: {currentVideoData.duration}</p>
                  <Button className="mt-4 bg-white text-black hover:bg-gray-100">
                    <Play className="h-4 w-4 mr-2" />
                    Play Video
                  </Button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">{currentVideoData.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Watched: {currentVideoData.watchTime} / {currentVideoData.duration}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{currentVideoData.description}</p>
                <Progress value={75} className="mt-3" />
              </div>
            </CardContent>
          </Card>

          {/* Learning Materials */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Learning Materials
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {learningMaterials.map((material) => (
                <div key={material.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{material.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{material.type}</span>
                        <span>{material.size}</span>
                        <span>{material.downloads} downloads</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </Button>
                    <Button size="sm">
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Course Content and Quick Actions */}
        <div className="space-y-6">
          {/* Course Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Course Content
              </CardTitle>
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
                    <p className="text-xs text-muted-foreground">{lecture.duration}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <MessageSquare className="h-4 w-4 mr-2" />
                Ask AI Tutor
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Download All Notes
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <HelpCircle className="h-4 w-4 mr-2" />
                Take Practice Quiz
              </Button>
            </CardContent>
          </Card>

          {/* Course Progress */}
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
                  <span>{course.lecturesCompleted}/{course.totalLectures}</span>
                </div>
                <div className="flex justify-between">
                  <span>Time Remaining</span>
                  <span>~4 weeks</span>
                </div>
                <div className="flex justify-between">
                  <span>Next Milestone</span>
                  <span>80% Completion</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}