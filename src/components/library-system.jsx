import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BookOpen, 
  FileText, 
  Download, 
  Upload, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Star,
  PlayCircle,
  Image,
  Video,
  FileAudio,
  Archive,
  FolderOpen,
  Tag,
  Calendar,
  User,
  Clock,
  Heart,
  Share2
} from 'lucide-react';

interface LibraryItem {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'audio' | 'image' | 'document' | 'presentation';
  category: 'notes' | 'lectures' | 'assignments' | 'reference' | 'exam-papers';
  course: string;
  subject: string;
  uploadedBy: string;
  uploadDate: string;
  fileSize: string;
  downloads: number;
  rating: number;
  tags: string[];
  description?: string;
  thumbnail?: string;
  duration?: string; // for video/audio
  pages?: number; // for documents
  isFavorite?: boolean;
}

interface LibrarySystemProps {
  userRole: 'student' | 'teacher';
  userId: string;
}

export function LibrarySystem({ userRole, userId }: LibrarySystemProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);

  // Mock library data
  const libraryItems: LibraryItem[] = [
    {
      id: '1',
      title: 'Calculus Integration Techniques',
      type: 'pdf',
      category: 'notes',
      course: 'Advanced Mathematics',
      subject: 'Mathematics',
      uploadedBy: 'Dr. Sarah Johnson',
      uploadDate: '2024-01-20',
      fileSize: '2.5 MB',
      downloads: 156,
      rating: 4.8,
      tags: ['calculus', 'integration', 'mathematics'],
      description: 'Comprehensive notes on integration techniques including substitution, parts, and partial fractions.',
      pages: 45,
      isFavorite: true
    },
    {
      id: '2',
      title: 'Wave Motion Physics Lecture',
      type: 'video',
      category: 'lectures',
      course: 'Physics Fundamentals',
      subject: 'Physics',
      uploadedBy: 'Prof. Michael Chen',
      uploadDate: '2024-01-18',
      fileSize: '120 MB',
      downloads: 89,
      rating: 4.6,
      tags: ['waves', 'physics', 'motion'],
      description: 'Detailed explanation of wave properties, types, and mathematical representation.',
      duration: '45:30',
      isFavorite: false
    },
    {
      id: '3',
      title: 'Organic Chemistry Formula Sheet',
      type: 'pdf',
      category: 'reference',
      course: 'Chemistry Basics',
      subject: 'Chemistry',
      uploadedBy: 'Dr. Emily Davis',
      uploadDate: '2024-01-15',
      fileSize: '1.2 MB',
      downloads: 203,
      rating: 4.9,
      tags: ['organic', 'chemistry', 'formulas'],
      description: 'Quick reference sheet with all important organic chemistry formulas and reactions.',
      pages: 8,
      isFavorite: true
    },
    {
      id: '4',
      title: 'Math Assignment Solutions',
      type: 'pdf',
      category: 'assignments',
      course: 'Advanced Mathematics',
      subject: 'Mathematics',
      uploadedBy: 'Dr. Sarah Johnson',
      uploadDate: '2024-01-12',
      fileSize: '3.1 MB',
      downloads: 124,
      rating: 4.5,
      tags: ['solutions', 'assignments', 'mathematics'],
      description: 'Step-by-step solutions for Problem Set 4 with detailed explanations.',
      pages: 28,
      isFavorite: false
    },
    {
      id: '5',
      title: 'Physics Lab Demonstration',
      type: 'video',
      category: 'lectures',
      course: 'Physics Fundamentals',
      subject: 'Physics',
      uploadedBy: 'Prof. Michael Chen',
      uploadDate: '2024-01-10',
      fileSize: '95 MB',
      downloads: 67,
      rating: 4.4,
      tags: ['lab', 'physics', 'experiment'],
      description: 'Live demonstration of pendulum experiment with data analysis.',
      duration: '32:15',
      isFavorite: false
    },
    {
      id: '6',
      title: 'Previous Year Exam Papers',
      type: 'pdf',
      category: 'exam-papers',
      course: 'Advanced Mathematics',
      subject: 'Mathematics',
      uploadedBy: 'Dr. Sarah Johnson',
      uploadDate: '2024-01-08',
      fileSize: '4.2 MB',
      downloads: 278,
      rating: 4.7,
      tags: ['exam', 'previous-year', 'mathematics'],
      description: 'Collection of previous year exam papers with marking schemes.',
      pages: 52,
      isFavorite: true
    }
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
      case 'document':
        return <FileText className="h-6 w-6 text-red-500" />;
      case 'video':
        return <PlayCircle className="h-6 w-6 text-blue-500" />;
      case 'audio':
        return <FileAudio className="h-6 w-6 text-green-500" />;
      case 'image':
        return <Image className="h-6 w-6 text-purple-500" />;
      case 'presentation':
        return <Archive className="h-6 w-6 text-orange-500" />;
      default:
        return <FileText className="h-6 w-6 text-gray-500" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'notes': return 'bg-blue-100 text-blue-800';
      case 'lectures': return 'bg-green-100 text-green-800';
      case 'assignments': return 'bg-orange-100 text-orange-800';
      case 'reference': return 'bg-purple-100 text-purple-800';
      case 'exam-papers': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredItems = libraryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesCourse = selectedCourse === 'all' || item.course === selectedCourse;
    
    return matchesSearch && matchesCategory && matchesCourse;
  });

  const UploadDialog = () => (
    <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload New Material</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Title</Label>
              <Input placeholder="Enter material title" />
            </div>
            <div>
              <Label>Category</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="notes">Notes</SelectItem>
                  <SelectItem value="lectures">Lectures</SelectItem>
                  <SelectItem value="assignments">Assignments</SelectItem>
                  <SelectItem value="reference">Reference</SelectItem>
                  <SelectItem value="exam-papers">Exam Papers</SelectItem>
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
              <Label>Subject</Label>
              <Input placeholder="Enter subject" />
            </div>
          </div>

          <div>
            <Label>Description</Label>
            <Textarea placeholder="Describe the material content..." />
          </div>

          <div>
            <Label>Tags (comma separated)</Label>
            <Input placeholder="calculus, integration, mathematics" />
          </div>

          <div>
            <Label>Upload File</Label>
            <Input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.mp3,.jpg,.png" />
          </div>

          <div className="flex gap-2">
            <Button className="flex-1">
              <Upload className="h-4 w-4 mr-2" />
              Upload Material
            </Button>
            <Button variant="outline" className="flex-1">
              Save Draft
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const ItemDetailsDialog = () => (
    <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
      <DialogContent className="max-w-3xl">
        {selectedItem && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {getFileIcon(selectedItem.type)}
                {selectedItem.title}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">File Information</h4>
                  <div className="space-y-1 text-sm">
                    <p><strong>Type:</strong> {selectedItem.type.toUpperCase()}</p>
                    <p><strong>Size:</strong> {selectedItem.fileSize}</p>
                    <p><strong>Course:</strong> {selectedItem.course}</p>
                    <p><strong>Subject:</strong> {selectedItem.subject}</p>
                    {selectedItem.pages && <p><strong>Pages:</strong> {selectedItem.pages}</p>}
                    {selectedItem.duration && <p><strong>Duration:</strong> {selectedItem.duration}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold">Statistics</h4>
                  <div className="space-y-1 text-sm">
                    <p><strong>Uploaded by:</strong> {selectedItem.uploadedBy}</p>
                    <p><strong>Upload Date:</strong> {selectedItem.uploadDate}</p>
                    <p><strong>Downloads:</strong> {selectedItem.downloads}</p>
                    <div className="flex items-center gap-1">
                      <strong>Rating:</strong>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span>{selectedItem.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {selectedItem.description && (
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedItem.description}</p>
                </div>
              )}

              <div>
                <h4 className="font-semibold mb-2">Tags</h4>
                <div className="flex gap-2">
                  {selectedItem.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">{tag}</Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline">
                  <Heart className="h-4 w-4 mr-2" />
                  Add to Favorites
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                {userRole === 'teacher' && (
                  <Button variant="outline">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );

  const GridView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {filteredItems.map((item) => (
        <Card key={item.id} className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {getFileIcon(item.type)}
                  {item.isFavorite && (
                    <Heart className="h-4 w-4 text-red-500 fill-current" />
                  )}
                </div>
                <Badge className={getCategoryColor(item.category)} variant="secondary">
                  {item.category}
                </Badge>
              </div>

              <div onClick={() => setSelectedItem(item)}>
                <h3 className="font-semibold text-sm line-clamp-2 mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span>{item.course}</span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-yellow-500" />
                    {item.rating}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{item.fileSize}</span>
                  <span>{item.downloads} downloads</span>
                </div>

                <div className="flex gap-1">
                  {item.tags.slice(0, 2).map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {item.tags.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{item.tags.length - 2}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex gap-1">
                <Button size="sm" className="flex-1" onClick={() => setSelectedItem(item)}>
                  <Eye className="h-3 w-3 mr-1" />
                  View
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="h-3 w-3" />
                </Button>
                {userRole === 'teacher' && (
                  <Button size="sm" variant="outline">
                    <Edit className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const ListView = () => (
    <div className="space-y-2">
      {filteredItems.map((item) => (
        <Card key={item.id} className="hover:shadow-sm transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {getFileIcon(item.type)}
                {item.isFavorite && (
                  <Heart className="h-4 w-4 text-red-500 fill-current" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold truncate">{item.title}</h3>
                  <Badge className={getCategoryColor(item.category)} variant="secondary">
                    {item.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground truncate">{item.description}</p>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <span>{item.course}</span>
                <span>{item.fileSize}</span>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 text-yellow-500" />
                  <span>{item.rating}</span>
                </div>
                <span>{item.downloads} downloads</span>
              </div>

              <div className="flex gap-1">
                <Button size="sm" variant="outline" onClick={() => setSelectedItem(item)}>
                  <Eye className="h-3 w-3" />
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="h-3 w-3" />
                </Button>
                {userRole === 'teacher' && (
                  <>
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Library</h2>
          <p className="text-muted-foreground">Access and manage learning materials</p>
        </div>
        <div className="flex gap-2">
          {userRole === 'teacher' && (
            <Button onClick={() => setUploadDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Upload Material
            </Button>
          )}
          <Button variant="outline">
            <FolderOpen className="h-4 w-4 mr-2" />
            My Favorites
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search materials by title or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="notes">Notes</SelectItem>
            <SelectItem value="lectures">Lectures</SelectItem>
            <SelectItem value="assignments">Assignments</SelectItem>
            <SelectItem value="reference">Reference</SelectItem>
            <SelectItem value="exam-papers">Exam Papers</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedCourse} onValueChange={setSelectedCourse}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Courses</SelectItem>
            <SelectItem value="Advanced Mathematics">Advanced Mathematics</SelectItem>
            <SelectItem value="Physics Fundamentals">Physics Fundamentals</SelectItem>
            <SelectItem value="Chemistry Basics">Chemistry Basics</SelectItem>
          </SelectContent>
        </Select>

        <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as 'grid' | 'list')}>
          <TabsList>
            <TabsTrigger value="grid">Grid</TabsTrigger>
            <TabsTrigger value="list">List</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{libraryItems.length}</div>
            <div className="text-sm text-muted-foreground">Total Materials</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{libraryItems.filter(item => item.category === 'notes').length}</div>
            <div className="text-sm text-muted-foreground">Notes</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{libraryItems.filter(item => item.category === 'lectures').length}</div>
            <div className="text-sm text-muted-foreground">Lectures</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{libraryItems.filter(item => item.isFavorite).length}</div>
            <div className="text-sm text-muted-foreground">Favorites</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{libraryItems.reduce((sum, item) => sum + item.downloads, 0)}</div>
            <div className="text-sm text-muted-foreground">Total Downloads</div>
          </CardContent>
        </Card>
      </div>

      {/* Content */}
      {filteredItems.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium mb-2">No materials found</h3>
            <p className="text-muted-foreground">
              {searchQuery ? 'Try adjusting your search criteria' : 'No materials available in this category'}
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {viewMode === 'grid' ? <GridView /> : <ListView />}
        </>
      )}

      <UploadDialog />
      <ItemDetailsDialog />
    </div>
  );
}