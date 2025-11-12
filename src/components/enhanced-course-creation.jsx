import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { 
  Plus, 
  Upload, 
  Video, 
  FileText, 
  Calendar,
  Users,
  Save,
  Eye,
  Edit,
  Trash2,
  Copy,
  BookOpen,
  Play,
  Download,
  Clock,
  Star,
  Settings,
  ArrowLeft,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface EnhancedCourseCreationProps {
  mode: 'create' | 'edit';
  courseId?: number;
  onBack: () => void;
}

export function EnhancedCourseCreation({ mode, courseId, onBack }: EnhancedCourseCreationProps) {
  const [activeTab, setActiveTab] = useState('basic');
  const [courseData, setCourseData] = useState({
    title: mode === 'edit' ? 'Advanced Mathematics' : '',
    description: mode === 'edit' ? 'Master advanced mathematical concepts including calculus, linear algebra, and differential equations.' : '',
    category: mode === 'edit' ? 'Mathematics' : '',
    level: mode === 'edit' ? 'Advanced' : '',
    duration: mode === 'edit' ? '16' : '',
    language: mode === 'edit' ? 'English' : '',
    isPublished: mode === 'edit' ? true : false,
    allowDiscussions: true,
    requireApproval: false
  });

  const [lectures, setLectures] = useState([
    {
      id: 1,
      title: 'Introduction to Calculus',
      description: 'Learn the fundamental concepts of differential calculus',
      videoFile: mode === 'edit' ? 'intro_calculus.mp4' : null,
      duration: '45:30',
      materials: ['calculus_notes.pdf', 'practice_problems.pdf'],
      isPublished: true
    },
    {
      id: 2,
      title: 'Limits and Continuity',
      description: 'Understanding limits, continuity, and their applications',
      videoFile: mode === 'edit' ? 'limits_continuity.mp4' : null,
      duration: '42:18',
      materials: ['limits_slides.ppt'],
      isPublished: true
    }
  ]);

  const [studyMaterials, setStudyMaterials] = useState([
    {
      id: 1,
      title: 'Course Syllabus',
      type: 'PDF',
      size: '245 KB',
      category: 'Syllabus'
    },
    {
      id: 2,
      title: 'Formula Reference Sheet',
      type: 'PDF',
      size: '1.2 MB',
      category: 'Reference'
    },
    {
      id: 3,
      title: 'Practice Problem Sets',
      type: 'ZIP',
      size: '5.4 MB',
      category: 'Practice'
    }
  ]);

  const [schedule, setSchedule] = useState([
    {
      id: 1,
      day: 'Monday',
      time: '10:00 AM - 11:30 AM',
      type: 'Lecture',
      room: 'Room 301'
    },
    {
      id: 2,
      day: 'Wednesday',
      time: '10:00 AM - 11:30 AM',
      type: 'Lecture',
      room: 'Room 301'
    },
    {
      id: 3,
      day: 'Friday',
      time: '2:00 PM - 3:30 PM',
      type: 'Lab Session',
      room: 'Lab 205'
    }
  ]);

  const handleSaveCourse = () => {
    alert(`Course ${mode === 'create' ? 'created' : 'updated'} successfully!`);
    onBack();
  };

  const handlePublishCourse = () => {
    setCourseData(prev => ({ ...prev, isPublished: true }));
    alert('Course published successfully!');
  };

  const BasicInfoTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Course Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Course Title</Label>
              <Input
                id="title"
                value={courseData.title}
                onChange={(e) => setCourseData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter course title"
              />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={courseData.category} onValueChange={(value) => setCourseData(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Chemistry">Chemistry</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Biology">Biology</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="description">Course Description</Label>
            <Textarea
              id="description"
              value={courseData.description}
              onChange={(e) => setCourseData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe what students will learn in this course"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="level">Difficulty Level</Label>
              <Select value={courseData.level} onValueChange={(value) => setCourseData(prev => ({ ...prev, level: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="duration">Duration (weeks)</Label>
              <Input
                id="duration"
                type="number"
                value={courseData.duration}
                onChange={(e) => setCourseData(prev => ({ ...prev, duration: e.target.value }))}
                placeholder="16"
              />
            </div>
            <div>
              <Label htmlFor="language">Language</Label>
              <Select value={courseData.language} onValueChange={(value) => setCourseData(prev => ({ ...prev, language: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Hindi">Hindi</SelectItem>
                  <SelectItem value="Spanish">Spanish</SelectItem>
                  <SelectItem value="French">French</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium">Course Settings</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Allow Student Discussions</Label>
                  <p className="text-sm text-muted-foreground">Enable discussion forums for this course</p>
                </div>
                <Switch
                  checked={courseData.allowDiscussions}
                  onCheckedChange={(checked) => setCourseData(prev => ({ ...prev, allowDiscussions: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Require Enrollment Approval</Label>
                  <p className="text-sm text-muted-foreground">Manually approve student enrollments</p>
                </div>
                <Switch
                  checked={courseData.requireApproval}
                  onCheckedChange={(checked) => setCourseData(prev => ({ ...prev, requireApproval: checked }))}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const LecturesTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Course Lectures</h3>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Lecture
        </Button>
      </div>

      <div className="space-y-4">
        {lectures.map((lecture, index) => (
          <Card key={lecture.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <h4 className="font-medium">{lecture.title}</h4>
                    {lecture.isPublished ? (
                      <Badge className="bg-green-100 text-green-700">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Published
                      </Badge>
                    ) : (
                      <Badge variant="outline">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Draft
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{lecture.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm">
                    {lecture.videoFile ? (
                      <div className="flex items-center gap-1 text-green-600">
                        <Video className="h-4 w-4" />
                        <span>{lecture.videoFile}</span>
                        <span>({lecture.duration})</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-orange-600">
                        <Video className="h-4 w-4" />
                        <span>No video uploaded</span>
                      </div>
                    )}
                    
                    {lecture.materials.length > 0 && (
                      <div className="flex items-center gap-1 text-blue-600">
                        <FileText className="h-4 w-4" />
                        <span>{lecture.materials.length} material(s)</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline">
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Copy className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {!lecture.videoFile && (
                <div className="mt-3 p-3 border-2 border-dashed border-gray-300 rounded-lg">
                  <div className="text-center">
                    <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-muted-foreground">Upload lecture video</p>
                    <Button size="sm" variant="outline" className="mt-2">
                      Choose File
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-dashed">
        <CardContent className="p-8 text-center">
          <Video className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="font-medium mb-2">Add New Lecture</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Upload videos, add descriptions, and attach study materials
          </p>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Lecture
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const MaterialsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Study Materials</h3>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Material
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {studyMaterials.map((material) => (
          <Card key={material.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <Badge variant="secondary">{material.category}</Badge>
              </div>
              
              <h4 className="font-medium mb-1">{material.title}</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <span>{material.type}</span>
                <span>•</span>
                <span>{material.size}</span>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Eye className="h-3 w-3 mr-1" />
                  View
                </Button>
                <Button size="sm" variant="outline">
                  <Edit className="h-3 w-3" />
                </Button>
                <Button size="sm" variant="outline" className="text-red-600">
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        <Card className="border-dashed hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-4 text-center">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <Plus className="h-5 w-5 text-gray-400" />
            </div>
            <h4 className="font-medium mb-1">Add Material</h4>
            <p className="text-sm text-muted-foreground">
              Upload PDFs, documents, or other resources
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const ScheduleTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Class Schedule</h3>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Schedule
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {schedule.map((slot) => (
              <div key={slot.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">{slot.day}</h4>
                    <p className="text-sm text-muted-foreground">{slot.time}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <Badge variant="outline">{slot.type}</Badge>
                    <p className="text-sm text-muted-foreground mt-1">{slot.room}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Button>
          <div>
            <h1 className="text-3xl font-bold">
              {mode === 'create' ? 'Create New Course' : 'Edit Course'}
            </h1>
            <p className="text-muted-foreground">
              {mode === 'create' 
                ? 'Set up your course content, lectures, and materials' 
                : 'Update course information and manage content'
              }
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {mode === 'edit' && (
            <Badge className={courseData.isPublished ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}>
              {courseData.isPublished ? 'Published' : 'Draft'}
            </Badge>
          )}
          <Button variant="outline">
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button onClick={handleSaveCourse}>
            {mode === 'create' ? 'Create Course' : 'Update Course'}
          </Button>
          {!courseData.isPublished && (
            <Button onClick={handlePublishCourse} className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Publish
            </Button>
          )}
        </div>
      </div>

      {/* Course Creation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="lectures">Lectures</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="basic">
          <BasicInfoTab />
        </TabsContent>

        <TabsContent value="lectures">
          <LecturesTab />
        </TabsContent>

        <TabsContent value="materials">
          <MaterialsTab />
        </TabsContent>

        <TabsContent value="schedule">
          <ScheduleTab />
        </TabsContent>
      </Tabs>

      {/* Progress Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Course Setup Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Basic Information</span>
              <Badge className="bg-green-100 text-green-700">
                <CheckCircle className="h-3 w-3 mr-1" />
                Complete
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Lectures ({lectures.length} added)</span>
              <Badge className="bg-green-100 text-green-700">
                <CheckCircle className="h-3 w-3 mr-1" />
                Complete
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Study Materials ({studyMaterials.length} files)</span>
              <Badge className="bg-green-100 text-green-700">
                <CheckCircle className="h-3 w-3 mr-1" />
                Complete
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Class Schedule ({schedule.length} slots)</span>
              <Badge className="bg-green-100 text-green-700">
                <CheckCircle className="h-3 w-3 mr-1" />
                Complete
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}