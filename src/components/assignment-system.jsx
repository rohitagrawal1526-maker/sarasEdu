import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  FileText, 
  Upload, 
  Download, 
  Calendar, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Star,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Send,
  Save,
  Timer,
  MessageSquare,
  BookOpen,
  Award
} from 'lucide-react';

interface Assignment {
  id: number;
  title: string;
  description: string;
  course: string;
  subject: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  marks?: number;
  totalMarks: number;
  grade?: string;
  teacherFeedback?: string;
  attachments?: string[];
  submittedFile?: string;
  submissionDate?: string;
  instructions: string;
  wordLimit?: number;
  fileTypes: string[];
}

interface AssignmentSystemProps {
  userRole: 'student' | 'teacher' | 'admin';
}

export function AssignmentSystem({ userRole }: AssignmentSystemProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [createAssignmentOpen, setCreateAssignmentOpen] = useState(false);
  const [submissionOpen, setSubmissionOpen] = useState(false);
  const [gradingOpen, setGradingOpen] = useState(false);

  // Mock data - in real app this would come from API
  const assignments: Assignment[] = [
    {
      id: 1,
      title: 'Calculus Problem Set 5',
      description: 'Solve the given integration and differentiation problems. Show all work steps clearly.',
      course: 'Advanced Mathematics',
      subject: 'Mathematics',
      dueDate: '2024-01-25 23:59',
      status: 'pending',
      totalMarks: 100,
      instructions: 'Complete all 15 problems. Upload your solution as PDF. Show detailed working for partial credit.',
      wordLimit: undefined,
      fileTypes: ['pdf', 'docx'],
      attachments: ['problem_set_5.pdf', 'formula_sheet.pdf']
    },
    {
      id: 2,
      title: 'Physics Lab Report - Wave Motion',
      description: 'Write a comprehensive lab report on the wave motion experiment conducted in class.',
      course: 'Physics Fundamentals',
      subject: 'Physics',
      dueDate: '2024-01-22 18:00',
      status: 'submitted',
      totalMarks: 50,
      submittedFile: 'wave_motion_report.pdf',
      submissionDate: '2024-01-21 16:30',
      instructions: 'Include methodology, observations, calculations, and conclusions. Minimum 1500 words.',
      wordLimit: 1500,
      fileTypes: ['pdf', 'docx']
    },
    {
      id: 3,
      title: 'Chemistry Essay - Organic Compounds',
      description: 'Essay on the properties and applications of organic compounds in daily life.',
      course: 'Chemistry Basics',
      subject: 'Chemistry',
      dueDate: '2024-01-20 12:00',
      status: 'graded',
      marks: 42,
      totalMarks: 50,
      grade: 'A-',
      teacherFeedback: 'Excellent analysis of organic compounds. Good use of examples. Could improve on molecular structure explanations.',
      submittedFile: 'organic_compounds_essay.pdf',
      submissionDate: '2024-01-19 10:15',
      instructions: 'Write a 2000-word essay. Include at least 5 references. APA citation format required.',
      wordLimit: 2000,
      fileTypes: ['pdf', 'docx']
    },
    {
      id: 4,
      title: 'Math Assignment - Trigonometry',
      description: 'Basic trigonometry problems and applications.',
      course: 'Advanced Mathematics',
      subject: 'Mathematics',
      dueDate: '2024-01-18 23:59',
      status: 'overdue',
      totalMarks: 25,
      instructions: 'Solve problems 1-20 from chapter 8. Show all calculations.',
      fileTypes: ['pdf', 'jpg', 'png']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'graded': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'graded': return <Award className="h-4 w-4" />;
      case 'overdue': return <AlertTriangle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const filteredAssignments = assignments.filter(assignment => {
    if (activeFilter === 'all') return true;
    return assignment.status === activeFilter;
  });

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const getTimeRemaining = (dueDate: string) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due.getTime() - now.getTime();
    
    if (diff < 0) return 'Overdue';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days} days ${hours} hours`;
    return `${hours} hours`;
  };

  const CreateAssignmentDialog = () => (
    <Dialog open={createAssignmentOpen} onOpenChange={setCreateAssignmentOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Assignment</DialogTitle>
          <DialogDescription>
            Create a new assignment for your students with detailed instructions and requirements.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Assignment Title</Label>
              <Input placeholder="Enter assignment title" />
            </div>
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
          </div>
          
          <div>
            <Label>Description</Label>
            <Textarea placeholder="Assignment description..." />
          </div>
          
          <div>
            <Label>Instructions</Label>
            <Textarea placeholder="Detailed instructions for students..." />
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Due Date</Label>
              <Input type="datetime-local" />
            </div>
            <div>
              <Label>Total Marks</Label>
              <Input type="number" placeholder="100" />
            </div>
            <div>
              <Label>Word Limit (Optional)</Label>
              <Input type="number" placeholder="1500" />
            </div>
          </div>
          
          <div>
            <Label>Allowed File Types</Label>
            <div className="flex gap-2 mt-2">
              <Badge variant="secondary">PDF</Badge>
              <Badge variant="secondary">DOCX</Badge>
              <Badge variant="secondary">JPG</Badge>
              <Badge variant="secondary">PNG</Badge>
            </div>
          </div>
          
          <div>
            <Label>Attach Reference Materials</Label>
            <Input type="file" multiple />
          </div>
          
          <div className="flex gap-2">
            <Button className="flex-1">Create Assignment</Button>
            <Button variant="outline" className="flex-1">Save as Draft</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const AssignmentDetailsDialog = () => (
    <Dialog open={!!selectedAssignment} onOpenChange={() => setSelectedAssignment(null)}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        {selectedAssignment && (
          <>
            <DialogHeader>
              <DialogTitle>{selectedAssignment.title}</DialogTitle>
              <DialogDescription>
                View assignment details, requirements, and submission information.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Badge variant="outline">{selectedAssignment.course}</Badge>
                  <Badge className={getStatusColor(selectedAssignment.status)}>
                    {getStatusIcon(selectedAssignment.status)}
                    <span className="ml-1">{selectedAssignment.status}</span>
                  </Badge>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Due: {selectedAssignment.dueDate}</p>
                  <p className="text-sm font-medium text-red-600">
                    {getTimeRemaining(selectedAssignment.dueDate)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Assignment Details</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Subject:</strong> {selectedAssignment.subject}</p>
                    <p><strong>Total Marks:</strong> {selectedAssignment.totalMarks}</p>
                    {selectedAssignment.wordLimit && (
                      <p><strong>Word Limit:</strong> {selectedAssignment.wordLimit} words</p>
                    )}
                    <p><strong>Accepted Formats:</strong> {selectedAssignment.fileTypes.join(', ').toUpperCase()}</p>
                  </div>
                </div>

                {selectedAssignment.status !== 'pending' && (
                  <div>
                    <h4 className="font-semibold mb-2">Submission Details</h4>
                    <div className="space-y-2 text-sm">
                      {selectedAssignment.submissionDate && (
                        <p><strong>Submitted:</strong> {selectedAssignment.submissionDate}</p>
                      )}
                      {selectedAssignment.marks !== undefined && (
                        <p><strong>Score:</strong> {selectedAssignment.marks}/{selectedAssignment.totalMarks}</p>
                      )}
                      {selectedAssignment.grade && (
                        <p><strong>Grade:</strong> {selectedAssignment.grade}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedAssignment.description}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Instructions</h4>
                <p className="text-sm">{selectedAssignment.instructions}</p>
              </div>

              {selectedAssignment.attachments && selectedAssignment.attachments.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">Reference Materials</h4>
                  <div className="space-y-2">
                    {selectedAssignment.attachments.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          <span className="text-sm">{file}</span>
                        </div>
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedAssignment.teacherFeedback && (
                <div>
                  <h4 className="font-semibold mb-2">Teacher Feedback</h4>
                  <div className="p-3 bg-blue-50 rounded border-l-4 border-blue-400">
                    <p className="text-sm">{selectedAssignment.teacherFeedback}</p>
                  </div>
                </div>
              )}

              {userRole === 'student' && selectedAssignment.status === 'pending' && (
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => setSubmissionOpen(true)}>
                    <Upload className="h-4 w-4 mr-2" />
                    Submit Assignment
                  </Button>
                </div>
              )}

              {userRole === 'teacher' && (
                <div className="space-y-4">
                  <h4 className="font-semibold">Student Submissions</h4>
                  <div className="space-y-3">
                    {[
                      { id: 1, name: 'John Doe', rollNumber: 'CS001', submissionFile: 'john_assignment.pdf', submissionTime: '2024-01-21 16:30', status: 'submitted', score: null },
                      { id: 2, name: 'Jane Smith', rollNumber: 'CS002', submissionFile: 'jane_assignment.pdf', submissionTime: '2024-01-21 14:15', status: 'graded', score: 85 },
                      { id: 3, name: 'Mike Johnson', rollNumber: 'CS003', submissionFile: 'mike_assignment.pdf', submissionTime: '2024-01-20 23:45', status: 'graded', score: 92 },
                      { id: 4, name: 'Sarah Wilson', rollNumber: 'CS004', submissionFile: null, submissionTime: null, status: 'pending', score: null }
                    ].map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                          </div>
                          <div>
                            {student.submissionFile ? (
                              <div>
                                <p className="text-sm">{student.submissionFile}</p>
                                <p className="text-xs text-muted-foreground">{student.submissionTime}</p>
                              </div>
                            ) : (
                              <p className="text-sm text-red-600">Not submitted</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {student.score !== null && (
                            <div className="text-center">
                              <p className="font-medium">{student.score}/100</p>
                              <p className="text-xs text-muted-foreground">Grade</p>
                            </div>
                          )}
                          {student.submissionFile && (
                            <>
                              <Button size="sm" variant="outline">
                                <Download className="h-3 w-3 mr-1" />
                                Download
                              </Button>
                              {student.status === 'submitted' && (
                                <Button size="sm" onClick={() => setGradingOpen(true)}>
                                  <Award className="h-3 w-3 mr-1" />
                                  Grade
                                </Button>
                              )}
                              {student.status === 'graded' && (
                                <Button size="sm" variant="outline">
                                  <Edit className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );

  const SubmissionDialog = () => (
    <Dialog open={submissionOpen} onOpenChange={setSubmissionOpen}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Submit Assignment</DialogTitle>
          <DialogDescription>
            Upload your completed assignment and add any additional comments for your teacher.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
            <div className="flex items-center gap-2 mb-2">
              <Timer className="h-4 w-4 text-yellow-600" />
              <span className="font-medium text-yellow-800">Deadline Reminder</span>
            </div>
            <p className="text-sm text-yellow-700">
              Time remaining: {selectedAssignment ? getTimeRemaining(selectedAssignment.dueDate) : ''}
            </p>
          </div>

          <div>
            <Label>Upload Your Work</Label>
            <Input type="file" accept={selectedAssignment?.fileTypes.map(type => `.${type}`).join(',')} />
            <p className="text-xs text-muted-foreground mt-1">
              Accepted formats: {selectedAssignment?.fileTypes.join(', ').toUpperCase()}
            </p>
          </div>

          <div>
            <Label>Additional Comments (Optional)</Label>
            <Textarea placeholder="Any additional notes for your teacher..." />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button className="flex-1">
              <Send className="h-4 w-4 mr-2" />
              Submit Final
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const GradingDialog = () => (
    <Dialog open={gradingOpen} onOpenChange={setGradingOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Grade Assignment - {selectedAssignment?.title}</DialogTitle>
          <DialogDescription>
            Review the student submission and provide a grade with detailed feedback.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
            <h4 className="font-medium mb-2">Student Submission</h4>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span className="text-sm">{selectedAssignment?.submittedFile}</span>
              </div>
              <Button size="sm" variant="outline">
                <Download className="h-3 w-3 mr-1" />
                Download
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Submitted: {selectedAssignment?.submissionDate}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Score</Label>
              <Input type="number" placeholder="0" max={selectedAssignment?.totalMarks} />
              <p className="text-xs text-muted-foreground">
                Out of {selectedAssignment?.totalMarks} marks
              </p>
            </div>
            <div>
              <Label>Grade</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A+">A+ (90-100%)</SelectItem>
                  <SelectItem value="A">A (80-89%)</SelectItem>
                  <SelectItem value="A-">A- (75-79%)</SelectItem>
                  <SelectItem value="B+">B+ (70-74%)</SelectItem>
                  <SelectItem value="B">B (65-69%)</SelectItem>
                  <SelectItem value="B-">B- (60-64%)</SelectItem>
                  <SelectItem value="C+">C+ (55-59%)</SelectItem>
                  <SelectItem value="C">C (50-54%)</SelectItem>
                  <SelectItem value="F">F (Below 50%)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>Feedback & Comments</Label>
            <Textarea 
              placeholder="Provide detailed feedback for the student..." 
              className="min-h-[100px]"
            />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">Save Draft</Button>
            <Button className="flex-1">
              <Send className="h-4 w-4 mr-2" />
              Submit Grade
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Assignments</h2>
        <div className="flex gap-2">
          {userRole === 'teacher' && (
            <Button onClick={() => setCreateAssignmentOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Assignment
            </Button>
          )}
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Filter Tabs - Remove status labels for teachers */}
      <Tabs value={activeFilter} onValueChange={setActiveFilter}>
        <TabsList>
          <TabsTrigger value="all">All Assignments</TabsTrigger>
          {userRole === 'student' && (
            <>
              <TabsTrigger value="pending">Pending ({assignments.filter(a => a.status === 'pending').length})</TabsTrigger>
              <TabsTrigger value="submitted">Submitted ({assignments.filter(a => a.status === 'submitted').length})</TabsTrigger>
              <TabsTrigger value="graded">Graded ({assignments.filter(a => a.status === 'graded').length})</TabsTrigger>
              <TabsTrigger value="overdue">Overdue ({assignments.filter(a => a.status === 'overdue').length})</TabsTrigger>
            </>
          )}
          {userRole === 'teacher' && (
            <>
              <TabsTrigger value="pending">Active ({assignments.filter(a => a.status === 'pending').length})</TabsTrigger>
              <TabsTrigger value="submitted">Submissions ({assignments.filter(a => a.status === 'submitted').length})</TabsTrigger>
              <TabsTrigger value="graded">Completed ({assignments.filter(a => a.status === 'graded').length})</TabsTrigger>
            </>
          )}
        </TabsList>

        <TabsContent value={activeFilter} className="space-y-4">
          {filteredAssignments.length === 0 ? (
            <Card className="p-8 text-center">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No assignments found</h3>
              <p className="text-muted-foreground">
                {activeFilter === 'all' ? 'No assignments available' : `No ${activeFilter} assignments`}
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAssignments.map((assignment) => (
                <Card 
                  key={assignment.id} 
                  className={`cursor-pointer hover:shadow-md transition-shadow ${
                    assignment.status === 'overdue' ? 'border-red-200 bg-red-50' : ''
                  }`}
                  onClick={() => setSelectedAssignment(assignment)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-sm line-clamp-2">{assignment.title}</h3>
                      <Badge className={`${getStatusColor(assignment.status)} text-xs`}>
                        {getStatusIcon(assignment.status)}
                        <span className="ml-1">{assignment.status}</span>
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                      {assignment.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <BookOpen className="h-3 w-3" />
                        <span>{assignment.course}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs">
                        <Calendar className="h-3 w-3" />
                        <span>{assignment.dueDate}</span>
                      </div>
                      
                      <div className={`flex items-center gap-2 text-xs ${
                        isOverdue(assignment.dueDate) ? 'text-red-600' : 'text-orange-600'
                      }`}>
                        <Timer className="h-3 w-3" />
                        <span>{getTimeRemaining(assignment.dueDate)}</span>
                      </div>
                      
                      {assignment.attachments && assignment.attachments.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-blue-600">
                          <FileText className="h-3 w-3" />
                          <span>{assignment.attachments.length} attachment(s)</span>
                        </div>
                      )}
                    </div>
                    
                    {assignment.status === 'graded' && (
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Score:</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold">{assignment.marks}/{assignment.totalMarks}</span>
                            <Badge variant="outline">{assignment.grade}</Badge>
                          </div>
                        </div>
                        <Progress 
                          value={(assignment.marks! / assignment.totalMarks) * 100} 
                          className="mt-2" 
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <CreateAssignmentDialog />
      <AssignmentDetailsDialog />
      <SubmissionDialog />
      <GradingDialog />
    </div>
  );
}