import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Plus, 
  Upload, 
  Video, 
  FileText, 
  Edit,
  Trash2,
  Save,
  Eye,
  PlayCircle,
  BookOpen,
  Clock,
  Users,
  Star,
  Settings,
  DollarSign
} from 'lucide-react';

interface CourseCreationProps {
  courseId?: number;
  mode: 'create' | 'edit';
  onBack: () => void;
  onSave: (courseData: any) => void;
}

export function CourseCreation({ courseId, mode, onBack, onSave }: CourseCreationProps) {
  const [courseData, setCourseData] = useState({
    title: mode === 'edit' ? 'Advanced Mathematics' : '',
    subtitle: mode === 'edit' ? 'Master calculus, linear algebra, and differential equations' : '',
    description: mode === 'edit' ? 'This comprehensive course covers advanced mathematical concepts including differential calculus, integral calculus, linear algebra, and differential equations. Perfect for students pursuing STEM fields.' : '',
    category: mode === 'edit' ? 'Mathematics' : '',
    level: mode === 'edit' ? 'Advanced' : '',
    duration: mode === 'edit' ? '16' : '',
    price: mode === 'edit' ? '299' : '',
    language: mode === 'edit' ? 'English' : '',
    prerequisites: mode === 'edit' ? 'Basic calculus, Linear algebra fundamentals' : '',
    learningOutcomes: mode === 'edit' ? [
      'Master differential and integral calculus',
      'Understand linear algebra concepts',
      'Solve differential equations',
      'Apply mathematical concepts to real-world problems'
    ] : [''],
    tags: mode === 'edit' ? ['mathematics', 'calculus', 'algebra', 'advanced'] : []
  });

  const [lessons, setLessons] = useState(mode === 'edit' ? [
    {
      id: 1,
      title: 'Introduction to Advanced Calculus',
      description: 'Overview of calculus concepts and applications',
      videoUrl: '',
      duration: '24:35',
      materials: [
        { name: 'Lecture Notes.pdf', type: 'PDF', size: '2.4 MB' },
        { name: 'Practice Problems.pdf', type: 'PDF', size: '1.2 MB' }
      ],
      completed: true
    },
    {
      id: 2,
      title: 'Limits and Continuity',
      description: 'Understanding limits and continuous functions',
      videoUrl: '',
      duration: '32:18',
      materials: [
        { name: 'Limits Guide.pdf', type: 'PDF', size: '1.8 MB' }
      ],
      completed: false
    }
  ] : []);

  const [currentTab, setCurrentTab] = useState('basic-info');
  const [newTag, setNewTag] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setCourseData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field: string, index: number, value: string) => {
    setCourseData(prev => ({
      ...prev,
      [field]: prev[field].map((item: string, i: number) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field: string) => {
    setCourseData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayItem = (field: string, index: number) => {
    setCourseData(prev => ({
      ...prev,
      [field]: prev[field].filter((_: any, i: number) => i !== index)
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !courseData.tags.includes(newTag.trim())) {
      setCourseData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setCourseData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const addLesson = () => {
    const newLesson = {
      id: lessons.length + 1,
      title: '',
      description: '',
      videoUrl: '',
      duration: '',
      materials: [],
      completed: false
    };
    setLessons([...lessons, newLesson]);
  };

  const updateLesson = (id: number, field: string, value: any) => {
    setLessons(prev =>
      prev.map(lesson =>
        lesson.id === id ? { ...lesson, [field]: value } : lesson
      )
    );
  };

  const deleteLesson = (id: number) => {
    setLessons(prev => prev.filter(lesson => lesson.id !== id));
  };

  const handleSave = () => {
    const completeData = {
      ...courseData,
      lessons,
      lastModified: new Date().toISOString()
    };
    onSave(completeData);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Button>
          <div>
            <h1 className="text-3xl font-bold">
              {mode === 'create' ? 'Create New Course' : 'Edit Course'}
            </h1>
            {mode === 'edit' && (
              <p className="text-muted-foreground">Course ID: #{courseId}</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            {mode === 'create' ? 'Create Course' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic-info">Basic Information</TabsTrigger>
          <TabsTrigger value="content">Course Content</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Basic Information Tab */}
        <TabsContent value="basic-info" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Course Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Course Title *</Label>
                  <Input
                    id="title"
                    value={courseData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Enter course title"
                  />
                </div>

                <div>
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input
                    id="subtitle"
                    value={courseData.subtitle}
                    onChange={(e) => handleInputChange('subtitle', e.target.value)}
                    placeholder="Brief description for course listing"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={courseData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Detailed course description"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={courseData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mathematics">Mathematics</SelectItem>
                        <SelectItem value="Physics">Physics</SelectItem>
                        <SelectItem value="Computer Science">Computer Science</SelectItem>
                        <SelectItem value="Chemistry">Chemistry</SelectItem>
                        <SelectItem value="Biology">Biology</SelectItem>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="level">Difficulty Level</Label>
                    <Select value={courseData.level} onValueChange={(value) => handleInputChange('level', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                        <SelectItem value="Expert">Expert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="duration">Duration (weeks)</Label>
                    <Input
                      id="duration"
                      type="number"
                      value={courseData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      placeholder="16"
                    />
                  </div>

                  <div>
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={courseData.price}
                      onChange={(e) => handleInputChange('price', e.target.value)}
                      placeholder="299"
                    />
                  </div>

                  <div>
                    <Label htmlFor="language">Language</Label>
                    <Select value={courseData.language} onValueChange={(value) => handleInputChange('language', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Spanish">Spanish</SelectItem>
                        <SelectItem value="French">French</SelectItem>
                        <SelectItem value="German">German</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="prerequisites">Prerequisites</Label>
                  <Textarea
                    id="prerequisites"
                    value={courseData.prerequisites}
                    onChange={(e) => handleInputChange('prerequisites', e.target.value)}
                    placeholder="List any prerequisites or recommended background"
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Learning Outcomes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {courseData.learningOutcomes.map((outcome, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={outcome}
                      onChange={(e) => handleArrayChange('learningOutcomes', index, e.target.value)}
                      placeholder="What will students learn?"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeArrayItem('learningOutcomes', index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  onClick={() => addArrayItem('learningOutcomes')}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Learning Outcome
                </Button>

                {/* Tags Section */}
                <div className="mt-6">
                  <Label>Course Tags</Label>
                  <div className="flex gap-2 mb-2">
                    <Input
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      placeholder="Add tag"
                      onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    />
                    <Button onClick={addTag} size="sm">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {courseData.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="cursor-pointer">
                        {tag}
                        <button onClick={() => removeTag(tag)} className="ml-1">×</button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Course Content Tab */}
        <TabsContent value="content" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Course Lessons</CardTitle>
              <Button onClick={addLesson}>
                <Plus className="h-4 w-4 mr-2" />
                Add Lesson
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {lessons.map((lesson, index) => (
                <Card key={lesson.id} className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium">{index + 1}</span>
                        </div>
                        <div>
                          <h4 className="font-medium">Lesson {index + 1}</h4>
                          {lesson.duration && (
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {lesson.duration}
                            </p>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteLesson(lesson.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Lesson Title</Label>
                      <Input
                        value={lesson.title}
                        onChange={(e) => updateLesson(lesson.id, 'title', e.target.value)}
                        placeholder="Enter lesson title"
                      />
                    </div>

                    <div>
                      <Label>Description</Label>
                      <Textarea
                        value={lesson.description}
                        onChange={(e) => updateLesson(lesson.id, 'description', e.target.value)}
                        placeholder="Brief description of the lesson"
                        rows={2}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Video Duration</Label>
                        <Input
                          value={lesson.duration}
                          onChange={(e) => updateLesson(lesson.id, 'duration', e.target.value)}
                          placeholder="24:35"
                        />
                      </div>
                      <div className="flex items-end">
                        <Button variant="outline" className="w-full">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Video
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label>Learning Materials</Label>
                      <div className="space-y-2">
                        {lesson.materials.map((material, mIndex) => (
                          <div key={mIndex} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                            <FileText className="h-4 w-4" />
                            <span className="flex-1">{material.name}</span>
                            <Badge variant="outline">{material.type}</Badge>
                            <span className="text-sm text-muted-foreground">{material.size}</span>
                          </div>
                        ))}
                        <Button variant="outline" size="sm" className="w-full">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Material
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Materials Tab */}
        <TabsContent value="materials" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Course Materials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-dashed border-2 border-gray-300 hover:border-blue-400 transition-colors">
                  <CardContent className="p-8 text-center">
                    <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="font-semibold mb-2">Upload Course Thumbnail</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Recommended: 1280x720px, JPG or PNG
                    </p>
                    <Button variant="outline">Choose File</Button>
                  </CardContent>
                </Card>

                <Card className="border-dashed border-2 border-gray-300 hover:border-blue-400 transition-colors">
                  <CardContent className="p-8 text-center">
                    <Video className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="font-semibold mb-2">Upload Promo Video</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Optional promotional video for your course
                    </p>
                    <Button variant="outline">Choose File</Button>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Additional Resources</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Upload Course Syllabus
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Add Reference Materials
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Upload className="h-4 w-4 mr-2" />
                      Bulk Upload Resources
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Course Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Course Status</Label>
                  <Select defaultValue="draft">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Enrollment Type</Label>
                  <Select defaultValue="open">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open Enrollment</SelectItem>
                      <SelectItem value="invite-only">Invite Only</SelectItem>
                      <SelectItem value="scheduled">Scheduled Start</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Max Students</Label>
                  <Input type="number" placeholder="Leave empty for unlimited" />
                </div>

                <div>
                  <Label>Course Start Date</Label>
                  <Input type="date" />
                </div>

                <div>
                  <Label>Course End Date</Label>
                  <Input type="date" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Permissions & Access</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Course Visibility</Label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="visibility" value="public" defaultChecked />
                      <span>Public - Visible to all</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="visibility" value="unlisted" />
                      <span>Unlisted - Only via direct link</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="visibility" value="private" />
                      <span>Private - Invite only</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Student Permissions</Label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked />
                      <span>Download materials</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked />
                      <span>Discussion forums</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" />
                      <span>Peer reviews</span>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}