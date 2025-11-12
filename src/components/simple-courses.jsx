import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { 
  BookOpen, 
  Video, 
  Star,
  Users,
  Clock,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Play
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { EnhancedCourseDetail } from './enhanced-course-detail';
import { EnhancedCourseCreation } from './enhanced-course-creation';

interface SimpleCoursesProps {
  userRole: 'student' | 'teacher' | 'admin';
}

export function SimpleCourses({ userRole }: SimpleCoursesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [courseCreationMode, setCourseCreationMode] = useState<{ mode: 'create' | 'edit'; courseId?: number } | null>(null);

  const courses = [
    {
      id: 1,
      title: 'Advanced Mathematics',
      instructor: 'Dr. Sarah Johnson',
      progress: 75,
      rating: 4.8,
      enrolled: 245,
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=300&h=200&fit=crop',
      status: 'active'
    },
    {
      id: 2,
      title: 'Physics Fundamentals',
      instructor: 'Prof. Michael Chen',
      progress: 60,
      rating: 4.6,
      enrolled: 189,
      image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=300&h=200&fit=crop',
      status: 'active'
    },
    {
      id: 3,
      title: 'Computer Science Basics',
      instructor: 'Dr. Emily Davis',
      progress: 90,
      rating: 4.9,
      enrolled: 312,
      image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&h=200&fit=crop',
      status: 'active'
    }
  ];

  if (selectedCourse) {
    return (
      <EnhancedCourseDetail 
        courseId={selectedCourse} 
        userRole={userRole}
        onBack={() => setSelectedCourse(null)} 
      />
    );
  }

  if (courseCreationMode) {
    return (
      <EnhancedCourseCreation
        mode={courseCreationMode.mode}
        courseId={courseCreationMode.courseId}
        onBack={() => setCourseCreationMode(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">
          {userRole === 'student' ? 'My Courses' : userRole === 'admin' ? 'All Courses' : 'Course Management'}
        </h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            <Input
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64"
            />
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          {userRole === 'teacher' && (
            <Button onClick={() => setCourseCreationMode({ mode: 'create' })}>
              <Plus className="h-4 w-4 mr-2" />
              Create Course
            </Button>
          )}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <div className="aspect-video relative">
              <ImageWithFallback 
                src={course.image} 
                alt={course.title}
                className="w-full h-full object-cover rounded-t-lg"
              />
              <div className="absolute top-2 right-2">
                <Badge variant="secondary">{course.rating}★</Badge>
              </div>
            </div>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-lg">{course.title}</h3>
                  <p className="text-sm text-muted-foreground">{course.instructor}</p>
                </div>
                
                {userRole === 'student' ? (
                  <>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" onClick={() => setSelectedCourse(course.id)}>
                        <Play className="h-3 w-3 mr-1" />
                        Continue Learning
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{course.enrolled} students</Badge>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="h-3 w-3" />
                        <span>{course.rating}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1" onClick={() => setSelectedCourse(course.id)}>
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      {userRole === 'teacher' && (
                        <Button size="sm" variant="outline" onClick={(e) => {
                          e.stopPropagation();
                          setCourseCreationMode({ mode: 'edit', courseId: course.id });
                        }}>
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}