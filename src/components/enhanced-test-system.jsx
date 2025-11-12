import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy,
  Medal,
  Award,
  Crown,
  Star,
  Users,
  BarChart3,
  TrendingUp,
  Target,
  Zap,
  BookOpen,
  Calendar,
  Clock,
  Plus,
  Eye,
  Edit,
  Download,
  ArrowLeft,
  CheckCircle,
  XCircle,
  TrendingDown,
  ChevronRight,
  Filter,
  Search,
  FileText,
  Send,
  Trash2,
  Copy,
  Settings,
  X,
  PlayCircle,
  AlertCircle
} from 'lucide-react';

interface TestSystemProps {
  userRole: 'student' | 'teacher' | 'admin';
}

type ViewMode = 'list' | 'view' | 'create' | 'analytics' | 'take-test' | 'test-result';
type StudentViewMode = 'available' | 'completed';

interface Question {
  id: number;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  question: string;
  options?: string[];
  correctAnswer: string;
  points: number;
}

interface StudentSubmission {
  studentId: number;
  studentName: string;
  studentAvatar?: string;
  submittedAt: string;
  answers: { [questionId: number]: string };
  score: number;
  totalPoints: number;
  percentage: number;
}

interface Test {
  id: number;
  title: string;
  subject: string;
  scheduledDate: string;
  duration: string;
  totalStudents?: number;
  submitted?: number;
  averageScore?: number;
  topScore?: number;
  questions: Question[];
  submissions: StudentSubmission[];
  isActive?: boolean;
}

export function EnhancedTestSystem({ userRole }: TestSystemProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [studentViewMode, setStudentViewMode] = useState<StudentViewMode>('available');
  const [selectedTestId, setSelectedTestId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTestAnswers, setCurrentTestAnswers] = useState<{ [questionId: number]: string }>({});
  const [testResult, setTestResult] = useState<{ score: number; totalPoints: number; percentage: number; correctAnswers: number; totalQuestions: number } | null>(null);

  // Mock tests data
  const [allTests, setAllTests] = useState<Test[]>([
    {
      id: 1,
      title: 'Advanced Calculus Final',
      subject: 'Mathematics',
      scheduledDate: '2024-01-20',
      duration: '120 min',
      totalStudents: 45,
      submitted: 43,
      averageScore: 78.5,
      topScore: 98,
      isActive: false,
      questions: [
        {
          id: 1,
          type: 'multiple-choice',
          question: 'What is the derivative of x²?',
          options: ['x', '2x', 'x²', '2'],
          correctAnswer: '2x',
          points: 10
        },
        {
          id: 2,
          type: 'multiple-choice',
          question: 'What is the integral of 2x?',
          options: ['x', 'x²', '2x²', 'x² + C'],
          correctAnswer: 'x² + C',
          points: 10
        },
        {
          id: 3,
          type: 'true-false',
          question: 'The limit of sin(x)/x as x approaches 0 is 1.',
          correctAnswer: 'true',
          points: 5
        }
      ],
      submissions: [
        {
          studentId: 1,
          studentName: 'Sarah Chen',
          submittedAt: '2024-01-20 10:30 AM',
          answers: { 1: '2x', 2: 'x² + C', 3: 'true' },
          score: 25,
          totalPoints: 25,
          percentage: 100
        },
        {
          studentId: 2,
          studentName: 'Michael Rodriguez',
          submittedAt: '2024-01-20 10:45 AM',
          answers: { 1: '2x', 2: 'x²', 3: 'true' },
          score: 15,
          totalPoints: 25,
          percentage: 60
        },
        {
          studentId: 3,
          studentName: 'Emily Watson',
          submittedAt: '2024-01-20 11:00 AM',
          answers: { 1: 'x', 2: 'x² + C', 3: 'true' },
          score: 15,
          totalPoints: 25,
          percentage: 60
        }
      ]
    },
    {
      id: 2,
      title: 'Linear Algebra Midterm',
      subject: 'Mathematics',
      scheduledDate: '2024-01-25',
      duration: '90 min',
      totalStudents: 38,
      submitted: 0,
      averageScore: 0,
      topScore: 0,
      isActive: true,
      questions: [
        {
          id: 1,
          type: 'multiple-choice',
          question: 'What is the determinant of a 2x2 identity matrix?',
          options: ['0', '1', '2', '-1'],
          correctAnswer: '1',
          points: 10
        },
        {
          id: 2,
          type: 'multiple-choice',
          question: 'Which operation does NOT change the rank of a matrix?',
          options: ['Row multiplication', 'Row swap', 'Adding zero row', 'Scalar multiplication'],
          correctAnswer: 'Row swap',
          points: 10
        }
      ],
      submissions: []
    },
    {
      id: 3,
      title: 'Physics Mechanics Quiz',
      subject: 'Physics',
      scheduledDate: '2024-01-22',
      duration: '60 min',
      totalStudents: 42,
      submitted: 0,
      averageScore: 0,
      topScore: 0,
      isActive: true,
      questions: [
        {
          id: 1,
          type: 'multiple-choice',
          question: 'What is Newton\'s Second Law?',
          options: ['F = ma', 'E = mc²', 'v = u + at', 'P = mv'],
          correctAnswer: 'F = ma',
          points: 10
        }
      ],
      submissions: []
    }
  ]);

  // Student's completed tests
  const completedTests = allTests.filter(test => !test.isActive);
  const availableTests = allTests.filter(test => test.isActive);

  // Mock leaderboard data
  const leaderboardData = [
    { rank: 1, name: 'Sarah Chen', score: 98, totalTests: 12, avgScore: 96.5, streak: 8, badge: 'Gold Master', improvement: 5 },
    { rank: 2, name: 'Michael Rodriguez', score: 95, totalTests: 11, avgScore: 94.2, streak: 6, badge: 'Silver Star', improvement: 3 },
    { rank: 3, name: 'Emily Watson', score: 93, totalTests: 10, avgScore: 92.8, streak: 5, badge: 'Bronze Elite', improvement: 2 },
    { rank: 4, name: 'David Kim', score: 91, totalTests: 12, avgScore: 89.7, streak: 4, badge: 'Rising Star', improvement: -1 },
    { rank: 5, name: 'Jessica Brown', score: 89, totalTests: 9, avgScore: 87.3, streak: 3, badge: 'Achiever', improvement: 4 },
    { rank: 6, name: 'Alex Johnson', score: 87, totalTests: 11, avgScore: 85.9, streak: 2, badge: 'Learner', improvement: 0 },
    { rank: 7, name: 'Maria Garcia', score: 85, totalTests: 10, avgScore: 84.1, streak: 1, badge: 'Student', improvement: 2 },
    { rank: 8, name: 'Ryan Thompson', score: 83, totalTests: 8, avgScore: 82.5, streak: 0, badge: 'Newcomer', improvement: 1 }
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2: return <Medal className="h-6 w-6 text-gray-400" />;
      case 3: return <Award className="h-6 w-6 text-amber-600" />;
      default: return <Trophy className="h-5 w-5 text-gray-500" />;
    }
  };

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Gold Master': return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
      case 'Silver Star': return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white';
      case 'Bronze Elite': return 'bg-gradient-to-r from-amber-400 to-amber-600 text-white';
      case 'Rising Star': return 'bg-gradient-to-r from-blue-400 to-blue-600 text-white';
      case 'Achiever': return 'bg-gradient-to-r from-green-400 to-green-600 text-white';
      default: return 'bg-gray-200 text-gray-700';
    }
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'bg-green-100 text-green-800';
    if (grade.startsWith('B')) return 'bg-blue-100 text-blue-800';
    if (grade.startsWith('C')) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getGradeFromPercentage = (percentage: number): string => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 85) return 'A';
    if (percentage >= 80) return 'A-';
    if (percentage >= 75) return 'B+';
    if (percentage >= 70) return 'B';
    if (percentage >= 65) return 'B-';
    if (percentage >= 60) return 'C+';
    if (percentage >= 55) return 'C';
    if (percentage >= 50) return 'C-';
    return 'F';
  };

  // Auto-grade test submission
  const gradeTest = (test: Test, answers: { [questionId: number]: string }): { score: number; totalPoints: number; percentage: number; correctAnswers: number } => {
    let score = 0;
    let totalPoints = 0;
    let correctAnswers = 0;

    test.questions.forEach(question => {
      totalPoints += question.points;
      const studentAnswer = answers[question.id]?.toLowerCase().trim();
      const correctAnswer = question.correctAnswer.toLowerCase().trim();

      if (studentAnswer === correctAnswer) {
        score += question.points;
        correctAnswers++;
      }
    });

    const percentage = totalPoints > 0 ? Math.round((score / totalPoints) * 100) : 0;

    return { score, totalPoints, percentage, correctAnswers };
  };

  const handleExportTest = (testId: number) => {
    const test = allTests.find(t => t.id === testId);
    if (!test) return;

    const headers = ['Student Name', 'Submitted At', 'Score', 'Total Points', 'Percentage', 'Grade'];
    const rows = test.submissions.map(s => [
      s.studentName,
      s.submittedAt,
      s.score.toString(),
      s.totalPoints.toString(),
      `${s.percentage}%`,
      getGradeFromPercentage(s.percentage)
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${test.title.replace(/\s+/g, '_')}_submissions.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  // Student Test Taking Interface
  const TakeTestInterface = () => {
    const test = allTests.find(t => t.id === selectedTestId);
    if (!test) return null;

    const handleAnswerChange = (questionId: number, answer: string) => {
      setCurrentTestAnswers(prev => ({
        ...prev,
        [questionId]: answer
      }));
    };

    const handleSubmitTest = () => {
      const result = gradeTest(test, currentTestAnswers);
      setTestResult({
        ...result,
        totalQuestions: test.questions.length
      });

      // Save submission (in real app, this would be an API call)
      const newSubmission: StudentSubmission = {
        studentId: 999,
        studentName: 'Current Student',
        submittedAt: new Date().toLocaleString(),
        answers: currentTestAnswers,
        score: result.score,
        totalPoints: result.totalPoints,
        percentage: result.percentage
      };

      setAllTests(prev => prev.map(t => 
        t.id === test.id 
          ? { ...t, submissions: [...t.submissions, newSubmission], submitted: (t.submitted || 0) + 1 }
          : t
      ));

      setViewMode('test-result');
    };

    const allQuestionsAnswered = test.questions.every(q => currentTestAnswers[q.id]);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => {
              setViewMode('list');
              setCurrentTestAnswers({});
            }}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tests
            </Button>
            <div>
              <h2 className="text-2xl font-bold">{test.title}</h2>
              <p className="text-muted-foreground">{test.subject} • {test.duration}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-orange-500" />
            <span className="font-medium">{test.duration}</span>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Test Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm">• Answer all questions to the best of your ability</p>
            <p className="text-sm">• Your test will be automatically graded upon submission</p>
            <p className="text-sm">• You will see your results immediately after submitting</p>
            <p className="text-sm">• Make sure to review your answers before submitting</p>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {test.questions.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">Question {index + 1}</Badge>
                          <Badge>{question.points} points</Badge>
                        </div>
                        <p className="font-medium">{question.question}</p>
                      </div>
                    </div>

                    {question.type === 'multiple-choice' && question.options && (
                      <RadioGroup
                        value={currentTestAnswers[question.id] || ''}
                        onValueChange={(value) => handleAnswerChange(question.id, value)}
                      >
                        <div className="space-y-3">
                          {question.options.map((option, i) => (
                            <div
                              key={i}
                              className={`flex items-center space-x-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                                currentTestAnswers[question.id] === option
                                  ? 'border-blue-500 bg-blue-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                              onClick={() => handleAnswerChange(question.id, option)}
                            >
                              <RadioGroupItem value={option} id={`q${question.id}-${i}`} />
                              <Label htmlFor={`q${question.id}-${i}`} className="flex-1 cursor-pointer">
                                {option}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </RadioGroup>
                    )}

                    {question.type === 'true-false' && (
                      <RadioGroup
                        value={currentTestAnswers[question.id] || ''}
                        onValueChange={(value) => handleAnswerChange(question.id, value)}
                      >
                        <div className="space-y-3">
                          {['true', 'false'].map((option) => (
                            <div
                              key={option}
                              className={`flex items-center space-x-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                                currentTestAnswers[question.id] === option
                                  ? 'border-blue-500 bg-blue-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                              onClick={() => handleAnswerChange(question.id, option)}
                            >
                              <RadioGroupItem value={option} id={`q${question.id}-${option}`} />
                              <Label htmlFor={`q${question.id}-${option}`} className="flex-1 cursor-pointer capitalize">
                                {option}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </RadioGroup>
                    )}

                    {question.type === 'short-answer' && (
                      <Textarea
                        placeholder="Type your answer here..."
                        value={currentTestAnswers[question.id] || ''}
                        onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                        rows={4}
                        className="w-full"
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="sticky bottom-0 bg-background border-t p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {allQuestionsAnswered ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-orange-600" />
            )}
            <span className="text-sm">
              {Object.keys(currentTestAnswers).length} of {test.questions.length} questions answered
            </span>
          </div>
          <Button
            size="lg"
            onClick={handleSubmitTest}
            disabled={!allQuestionsAnswered}
          >
            <Send className="h-4 w-4 mr-2" />
            Submit Test
          </Button>
        </div>
      </motion.div>
    );
  };

  // Test Result Interface
  const TestResultInterface = () => {
    const test = allTests.find(t => t.id === selectedTestId);
    if (!test || !testResult) return null;

    const grade = getGradeFromPercentage(testResult.percentage);

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6"
      >
        <div className="text-center space-y-4 py-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            {testResult.percentage >= 80 ? (
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mx-auto">
                <Trophy className="h-12 w-12 text-white" />
              </div>
            ) : testResult.percentage >= 60 ? (
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mx-auto">
                <CheckCircle className="h-12 w-12 text-white" />
              </div>
            ) : (
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mx-auto">
                <AlertCircle className="h-12 w-12 text-white" />
              </div>
            )}
          </motion.div>

          <div>
            <h2 className="text-3xl font-bold mb-2">Test Submitted!</h2>
            <p className="text-muted-foreground">Your test has been automatically graded</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-blue-600">{testResult.score}</div>
                  <div className="text-sm text-muted-foreground">Points Earned</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-purple-600">{testResult.totalPoints}</div>
                  <div className="text-sm text-muted-foreground">Total Points</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-green-600">{testResult.percentage}%</div>
                  <div className="text-sm text-muted-foreground">Percentage</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card>
                <CardContent className="p-6 text-center">
                  <Badge className={`${getGradeColor(grade)} text-2xl px-4 py-2`}>
                    {grade}
                  </Badge>
                  <div className="text-sm text-muted-foreground mt-2">Grade</div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="max-w-3xl mx-auto"
          >
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Correct Answers</span>
                    <span className="font-bold">{testResult.correctAnswers} / {testResult.totalQuestions}</span>
                  </div>
                  <Progress value={(testResult.correctAnswers / testResult.totalQuestions) * 100} className="h-3" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="flex gap-4 justify-center pt-4">
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                setViewMode('list');
                setCurrentTestAnswers({});
                setTestResult(null);
                setSelectedTestId(null);
              }}
            >
              Back to Tests
            </Button>
            <Button
              size="lg"
              onClick={() => {
                setViewMode('list');
                setCurrentTestAnswers({});
                setTestResult(null);
                setSelectedTestId(null);
                setStudentViewMode('completed');
              }}
            >
              View All Results
            </Button>
          </div>
        </div>
      </motion.div>
    );
  };

  // Test View Interface for Teachers
  const TestViewInterface = () => {
    const test = allTests.find(t => t.id === selectedTestId);
    if (!test) return null;

    const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
    const [activeViewTab, setActiveViewTab] = useState<'submissions' | 'questions' | 'edit'>('submissions');
    const [editingQuestions, setEditingQuestions] = useState<Question[]>(test.questions);
    const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
    
    const selectedSubmission = test.submissions.find(s => s.studentId === selectedStudent);

    const handleSaveQuestions = () => {
      setAllTests(prev => prev.map(t => 
        t.id === test.id 
          ? { ...t, questions: editingQuestions }
          : t
      ));
      setActiveViewTab('questions');
    };

    const handleDeleteQuestion = (questionId: number) => {
      setEditingQuestions(prev => prev.filter(q => q.id !== questionId));
    };

    const handleUpdateQuestion = (updatedQuestion: Question) => {
      setEditingQuestions(prev => prev.map(q => 
        q.id === updatedQuestion.id ? updatedQuestion : q
      ));
      setEditingQuestion(null);
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setViewMode('list')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tests
            </Button>
            <div>
              <h2 className="text-2xl font-bold">{test.title}</h2>
              <p className="text-muted-foreground">{test.subject} • {test.scheduledDate}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setActiveViewTab('edit')}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Test
            </Button>
            <Button onClick={() => handleExportTest(test.id)}>
              <Download className="h-4 w-4 mr-2" />
              Export Submissions
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{test.submitted}/{test.totalStudents}</div>
              <div className="text-sm text-muted-foreground">Submissions</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{test.averageScore}%</div>
              <div className="text-sm text-muted-foreground">Average Score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{test.topScore}%</div>
              <div className="text-sm text-muted-foreground">Top Score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <FileText className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{test.questions.length}</div>
              <div className="text-sm text-muted-foreground">Questions</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeViewTab} onValueChange={(v: any) => setActiveViewTab(v)}>
          <TabsList>
            <TabsTrigger value="submissions">Submissions ({test.submissions.length})</TabsTrigger>
            <TabsTrigger value="questions">Questions ({test.questions.length})</TabsTrigger>
            <TabsTrigger value="edit">Edit Test</TabsTrigger>
          </TabsList>

          <TabsContent value="submissions" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Student Submissions List */}
              <Card>
                <CardHeader>
                  <CardTitle>Student Submissions (Auto-Graded)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-[600px] overflow-y-auto">
                    {test.submissions.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <FileText className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                        <p>No submissions yet</p>
                      </div>
                    ) : (
                      test.submissions.map((submission, index) => (
                        <motion.div
                          key={submission.studentId}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => setSelectedStudent(submission.studentId)}
                          className={`p-4 rounded-lg border cursor-pointer transition-all ${
                            selectedStudent === submission.studentId 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'hover:border-gray-300 hover:shadow-sm'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                                {submission.studentName.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <p className="font-medium">{submission.studentName}</p>
                                <p className="text-xs text-muted-foreground">{submission.submittedAt}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span className="font-bold text-green-600">{submission.percentage}%</span>
                              </div>
                              <Badge className={getGradeColor(getGradeFromPercentage(submission.percentage))}>
                                {getGradeFromPercentage(submission.percentage)}
                              </Badge>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Answer Review Panel */}
              <Card>
                <CardHeader>
                  <CardTitle>
                    {selectedSubmission ? `Review: ${selectedSubmission.studentName}` : 'Select a Student'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedSubmission ? (
                    <div className="space-y-4 max-h-[600px] overflow-y-auto">
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-blue-600">{selectedSubmission.score}</div>
                            <div className="text-xs text-muted-foreground">Score</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-purple-600">{selectedSubmission.percentage}%</div>
                            <div className="text-xs text-muted-foreground">Percentage</div>
                          </div>
                          <div>
                            <Badge className={`${getGradeColor(getGradeFromPercentage(selectedSubmission.percentage))} text-lg`}>
                              {getGradeFromPercentage(selectedSubmission.percentage)}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {test.questions.map((question, index) => {
                        const studentAnswer = selectedSubmission.answers[question.id];
                        const isCorrect = studentAnswer?.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();

                        return (
                          <motion.div
                            key={question.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-4 rounded-lg border"
                          >
                            <div className="space-y-3">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <p className="font-medium">Question {index + 1}</p>
                                  <p className="text-sm mt-1">{question.question}</p>
                                </div>
                                <Badge variant={isCorrect ? 'default' : 'destructive'} className="ml-2">
                                  {isCorrect ? `+${question.points}` : '0'} pts
                                </Badge>
                              </div>

                              <div className="space-y-2 ml-4">
                                <div className={`p-2 rounded text-sm ${
                                  isCorrect
                                    ? 'bg-green-100 text-green-800 border border-green-300'
                                    : 'bg-red-100 text-red-800 border border-red-300'
                                }`}>
                                  <div className="flex items-center gap-2">
                                    {isCorrect ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                                    <span><strong>Student Answer:</strong> {studentAnswer || 'No answer'}</span>
                                  </div>
                                </div>
                                {!isCorrect && (
                                  <div className="p-2 rounded bg-green-50 border border-green-200 text-sm">
                                    <span><strong>Correct Answer:</strong> {question.correctAnswer}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="h-[500px] flex items-center justify-center text-muted-foreground">
                      <div className="text-center">
                        <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                        <p>Select a student submission to review answers</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="questions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Test Questions</span>
                  <Badge className="text-lg">
                    Total Points: {test.questions.reduce((sum, q) => sum + q.points, 0)}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {test.questions.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                      <p>No questions added to this test yet</p>
                    </div>
                  ) : (
                    test.questions.map((question, index) => (
                      <motion.div
                        key={question.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-6 rounded-lg border bg-white hover:shadow-md transition-shadow"
                      >
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-3">
                                <Badge variant="outline">Question {index + 1}</Badge>
                                <Badge className="bg-blue-100 text-blue-800">
                                  {question.points} points
                                </Badge>
                                <Badge variant="secondary" className="capitalize">
                                  {question.type.replace('-', ' ')}
                                </Badge>
                              </div>
                              <p className="font-medium text-lg mb-3">{question.question}</p>
                              
                              {question.type === 'multiple-choice' && question.options && (
                                <div className="space-y-2 ml-4">
                                  {question.options.map((option, i) => {
                                    const isCorrect = option === question.correctAnswer;
                                    return (
                                      <div
                                        key={i}
                                        className={`p-3 rounded-lg border ${
                                          isCorrect
                                            ? 'bg-green-50 border-green-300 text-green-900'
                                            : 'bg-gray-50 border-gray-200'
                                        }`}
                                      >
                                        <div className="flex items-center gap-2">
                                          {isCorrect && <CheckCircle className="h-4 w-4 text-green-600" />}
                                          <span className="font-medium">{String.fromCharCode(65 + i)}.</span>
                                          <span>{option}</span>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              {question.type === 'true-false' && (
                                <div className="ml-4 p-3 rounded-lg bg-green-50 border border-green-300">
                                  <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-600" />
                                    <span className="font-medium">Correct Answer:</span>
                                    <span className="capitalize">{question.correctAnswer}</span>
                                  </div>
                                </div>
                              )}

                              {question.type === 'short-answer' && (
                                <div className="ml-4 p-3 rounded-lg bg-green-50 border border-green-300">
                                  <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-600" />
                                    <span className="font-medium">Expected Answer:</span>
                                    <span>{question.correctAnswer}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="edit" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Edit Test Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="h-5 w-5 text-orange-600" />
                      <div>
                        <p className="font-medium text-orange-900">Editing Mode</p>
                        <p className="text-sm text-orange-700">
                          {test.submissions.length > 0 
                            ? `Warning: ${test.submissions.length} students have already submitted. Changes may affect grading.`
                            : 'You can safely edit this test as no submissions have been made yet.'
                          }
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {editingQuestions.map((question, index) => (
                      <motion.div
                        key={question.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-4 rounded-lg border bg-white"
                      >
                        {editingQuestion?.id === question.id ? (
                          <QuestionEditForm
                            question={editingQuestion}
                            onSave={handleUpdateQuestion}
                            onCancel={() => setEditingQuestion(null)}
                          />
                        ) : (
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline">Q{index + 1}</Badge>
                                <Badge>{question.points} pts</Badge>
                                <Badge variant="secondary" className="capitalize">
                                  {question.type.replace('-', ' ')}
                                </Badge>
                              </div>
                              <p className="font-medium mb-2">{question.question}</p>
                              <div className="text-sm text-muted-foreground">
                                <span className="font-medium text-green-600">Answer:</span> {question.correctAnswer}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingQuestion(question)}
                              >
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDeleteQuestion(question.id)}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {editingQuestions.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                      <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                      <p>No questions in this test</p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleSaveQuestions} className="flex-1">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEditingQuestions(test.questions);
                        setEditingQuestion(null);
                        setActiveViewTab('questions');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    );
  };

  // Question Edit Form Component
  const QuestionEditForm = ({ question, onSave, onCancel }: {
    question: Question;
    onSave: (q: Question) => void;
    onCancel: () => void;
  }) => {
    const [editedQuestion, setEditedQuestion] = useState(question);

    return (
      <div className="space-y-4 p-4 bg-blue-50 rounded-lg">
        <div>
          <Label>Question</Label>
          <Textarea
            value={editedQuestion.question}
            onChange={(e) => setEditedQuestion({ ...editedQuestion, question: e.target.value })}
            rows={3}
            className="mt-2"
          />
        </div>

        {editedQuestion.type === 'multiple-choice' && editedQuestion.options && (
          <div className="space-y-3">
            <Label>Options (Select the correct answer)</Label>
            <RadioGroup
              value={editedQuestion.correctAnswer}
              onValueChange={(value) => setEditedQuestion({ ...editedQuestion, correctAnswer: value })}
            >
              {editedQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={option}
                    onChange={(e) => {
                      const newOptions = [...editedQuestion.options!];
                      newOptions[index] = e.target.value;
                      setEditedQuestion({ ...editedQuestion, options: newOptions });
                    }}
                  />
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`edit-option-${index}`} disabled={!option} />
                    <Label htmlFor={`edit-option-${index}`} className="text-xs">
                      Correct
                    </Label>
                  </div>
                </div>
              ))}
            </RadioGroup>
          </div>
        )}

        {editedQuestion.type === 'true-false' && (
          <div>
            <Label>Correct Answer</Label>
            <RadioGroup
              value={editedQuestion.correctAnswer}
              onValueChange={(value) => setEditedQuestion({ ...editedQuestion, correctAnswer: value })}
              className="mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="true" id="edit-true" />
                <Label htmlFor="edit-true">True</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="false" id="edit-false" />
                <Label htmlFor="edit-false">False</Label>
              </div>
            </RadioGroup>
          </div>
        )}

        {editedQuestion.type === 'short-answer' && (
          <div>
            <Label>Correct Answer</Label>
            <Input
              value={editedQuestion.correctAnswer}
              onChange={(e) => setEditedQuestion({ ...editedQuestion, correctAnswer: e.target.value })}
              className="mt-2"
            />
          </div>
        )}

        <div>
          <Label>Points</Label>
          <Input
            type="number"
            min="1"
            value={editedQuestion.points}
            onChange={(e) => setEditedQuestion({ ...editedQuestion, points: Number(e.target.value) })}
            className="mt-2 w-24"
          />
        </div>

        <div className="flex gap-2 pt-2">
          <Button onClick={() => onSave(editedQuestion)} className="flex-1">
            <CheckCircle className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    );
  };

  // Test Creation Interface
  const TestCreationInterface = () => {
    const [testTitle, setTestTitle] = useState('');
    const [testSubject, setTestSubject] = useState('');
    const [testDuration, setTestDuration] = useState('');
    const [testDate, setTestDate] = useState('');
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestion, setCurrentQuestion] = useState<Partial<Question>>({
      type: 'multiple-choice',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: '',
      points: 10
    });

    const addQuestion = () => {
      if (currentQuestion.question && currentQuestion.correctAnswer) {
        setQuestions([...questions, { ...currentQuestion, id: questions.length + 1 } as Question]);
        setCurrentQuestion({
          type: 'multiple-choice',
          question: '',
          options: ['', '', '', ''],
          correctAnswer: '',
          points: 10
        });
      }
    };

    const removeQuestion = (id: number) => {
      setQuestions(questions.filter(q => q.id !== id));
    };

    const handlePublishTest = () => {
      if (testTitle && testSubject && questions.length > 0) {
        const newTest: Test = {
          id: allTests.length + 1,
          title: testTitle,
          subject: testSubject,
          scheduledDate: testDate || new Date().toISOString().split('T')[0],
          duration: testDuration || '60 min',
          totalStudents: 45,
          submitted: 0,
          averageScore: 0,
          topScore: 0,
          isActive: true,
          questions: questions,
          submissions: []
        };

        setAllTests([...allTests, newTest]);
        setViewMode('list');
        
        // Reset form
        setTestTitle('');
        setTestSubject('');
        setTestDuration('');
        setTestDate('');
        setQuestions([]);
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setViewMode('list')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tests
            </Button>
            <h2 className="text-2xl font-bold">Create New Test</h2>
          </div>
          <Button onClick={handlePublishTest} disabled={!testTitle || !testSubject || questions.length === 0}>
            <Send className="h-4 w-4 mr-2" />
            Publish Test
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Test Details Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Test Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Test Title</Label>
                  <Input
                    placeholder="e.g., Advanced Calculus Final Exam"
                    value={testTitle}
                    onChange={(e) => setTestTitle(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Subject</Label>
                    <Select value={testSubject} onValueChange={setTestSubject}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mathematics">Mathematics</SelectItem>
                        <SelectItem value="Physics">Physics</SelectItem>
                        <SelectItem value="Chemistry">Chemistry</SelectItem>
                        <SelectItem value="Biology">Biology</SelectItem>
                        <SelectItem value="English">English</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Duration (minutes)</Label>
                    <Input
                      type="number"
                      placeholder="90"
                      value={testDuration}
                      onChange={(e) => setTestDuration(e.target.value)}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label>Scheduled Date</Label>
                  <Input
                    type="datetime-local"
                    value={testDate}
                    onChange={(e) => setTestDate(e.target.value)}
                    className="mt-2"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Add Question</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Question Type</Label>
                  <Select
                    value={currentQuestion.type}
                    onValueChange={(value: any) => setCurrentQuestion({ ...currentQuestion, type: value, options: value === 'multiple-choice' ? ['', '', '', ''] : undefined })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                      <SelectItem value="true-false">True/False</SelectItem>
                      <SelectItem value="short-answer">Short Answer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Question</Label>
                  <Textarea
                    placeholder="Enter your question..."
                    value={currentQuestion.question}
                    onChange={(e) => setCurrentQuestion({ ...currentQuestion, question: e.target.value })}
                    rows={3}
                    className="mt-2"
                  />
                </div>

                {currentQuestion.type === 'multiple-choice' && (
                  <div className="space-y-3">
                    <Label>Answer Options (Select the correct answer)</Label>
                    <RadioGroup
                      value={currentQuestion.correctAnswer}
                      onValueChange={(value) => setCurrentQuestion({ ...currentQuestion, correctAnswer: value })}
                    >
                      {currentQuestion.options?.map((option, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Input
                            placeholder={`Option ${index + 1}`}
                            value={option}
                            onChange={(e) => {
                              const newOptions = [...(currentQuestion.options || [])];
                              newOptions[index] = e.target.value;
                              setCurrentQuestion({ ...currentQuestion, options: newOptions });
                            }}
                          />
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value={option} id={`option-${index}`} disabled={!option} />
                            <Label htmlFor={`option-${index}`} className="text-xs text-muted-foreground">
                              Correct
                            </Label>
                          </div>
                        </div>
                      ))}
                    </RadioGroup>
                    <p className="text-xs text-muted-foreground">Select the radio button next to the correct answer</p>
                  </div>
                )}

                {currentQuestion.type === 'true-false' && (
                  <div>
                    <Label>Correct Answer</Label>
                    <RadioGroup
                      value={currentQuestion.correctAnswer}
                      onValueChange={(value) => setCurrentQuestion({ ...currentQuestion, correctAnswer: value })}
                      className="mt-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="true" id="true" />
                        <Label htmlFor="true">True</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="false" id="false" />
                        <Label htmlFor="false">False</Label>
                      </div>
                    </RadioGroup>
                  </div>
                )}

                {currentQuestion.type === 'short-answer' && (
                  <div>
                    <Label>Correct Answer</Label>
                    <Input
                      placeholder="Enter the correct answer (will be matched exactly)"
                      value={currentQuestion.correctAnswer}
                      onChange={(e) => setCurrentQuestion({ ...currentQuestion, correctAnswer: e.target.value })}
                      className="mt-2"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Note: Answer matching is case-insensitive and ignores extra spaces
                    </p>
                  </div>
                )}

                <div>
                  <Label>Points</Label>
                  <Input
                    type="number"
                    min="1"
                    value={currentQuestion.points}
                    onChange={(e) => setCurrentQuestion({ ...currentQuestion, points: Number(e.target.value) })}
                    className="mt-2 w-24"
                  />
                </div>

                <Button onClick={addQuestion} className="w-full" disabled={!currentQuestion.question || !currentQuestion.correctAnswer}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Question
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Questions Preview */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Questions ({questions.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[700px] overflow-y-auto">
                  {questions.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <FileText className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p>No questions added yet</p>
                    </div>
                  ) : (
                    questions.map((question, index) => (
                      <motion.div
                        key={question.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-3 rounded-lg border bg-white"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="text-xs">
                                Q{index + 1}
                              </Badge>
                              <Badge className="text-xs">
                                {question.points} pts
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                {question.type.replace('-', ' ')}
                              </Badge>
                            </div>
                            <p className="text-sm line-clamp-2 mb-2">{question.question}</p>
                            <div className="flex items-center gap-1 text-xs text-green-600">
                              <CheckCircle className="h-3 w-3" />
                              <span className="font-medium">Answer: {question.correctAnswer}</span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeQuestion(question.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {questions.length > 0 && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Total Points</span>
                      <span className="font-bold">
                        {questions.reduce((sum, q) => sum + q.points, 0)}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    );
  };

  // Test Analytics Interface
  const TestAnalyticsInterface = () => {
    const test = allTests.find(t => t.id === selectedTestId);
    if (!test) return null;

    const performanceData = [
      { range: '90-100', count: 8, percentage: 18.6 },
      { range: '80-89', count: 15, percentage: 34.9 },
      { range: '70-79', count: 12, percentage: 27.9 },
      { range: '60-69', count: 6, percentage: 14.0 },
      { range: '0-59', count: 2, percentage: 4.7 }
    ];

    const questionAnalysis = test.questions.map((q, i) => ({
      question: `Q${i + 1}`,
      correctRate: Math.floor(Math.random() * 40) + 60,
      avgTime: Math.floor(Math.random() * 5) + 1
    }));

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setViewMode('list')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tests
            </Button>
            <div>
              <h2 className="text-2xl font-bold">Test Analytics</h2>
              <p className="text-muted-foreground">{test.title}</p>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { label: 'Total Students', value: test.totalStudents, icon: Users, color: 'text-blue-600' },
            { label: 'Submitted', value: test.submitted, icon: CheckCircle, color: 'text-green-600' },
            { label: 'Average Score', value: `${test.averageScore}%`, icon: Target, color: 'text-purple-600' },
            { label: 'Top Score', value: `${test.topScore}%`, icon: Trophy, color: 'text-yellow-600' },
            { label: 'Completion Rate', value: `${Math.round(((test.submitted || 0) / (test.totalStudents || 1)) * 100)}%`, icon: TrendingUp, color: 'text-orange-600' }
          ].map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-4 text-center">
                  <metric.icon className={`h-8 w-8 ${metric.color} mx-auto mb-2`} />
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Score Distribution */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Score Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.map((data, index) => (
                    <motion.div
                      key={data.range}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{data.range}%</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{data.count} students</span>
                          <span className="font-bold">{data.percentage}%</span>
                        </div>
                      </div>
                      <div className="relative h-8 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${data.percentage}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-end pr-3"
                        >
                          {data.percentage > 15 && (
                            <span className="text-white text-sm font-medium">{data.count}</span>
                          )}
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Question Analysis */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Question Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {questionAnalysis.map((q, index) => (
                    <motion.div
                      key={q.question}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="p-4 rounded-lg border"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{q.question}</span>
                        <Badge variant={q.correctRate >= 70 ? 'default' : 'destructive'}>
                          {q.correctRate}% correct
                        </Badge>
                      </div>
                      <Progress value={q.correctRate} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-2">
                        Avg. time: {q.avgTime} min
                      </p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Top Performers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Top Performers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {test.submissions.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Trophy className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p>No submissions yet</p>
                    </div>
                  ) : (
                    test.submissions
                      .sort((a, b) => b.percentage - a.percentage)
                      .slice(0, 5)
                      .map((student, index) => (
                        <motion.div
                          key={student.studentId}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          className="flex items-center justify-between p-3 rounded-lg border"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 text-white font-bold">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium">{student.studentName}</p>
                              <p className="text-xs text-muted-foreground">{student.submittedAt}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg">
                              {student.percentage}%
                            </p>
                          </div>
                        </motion.div>
                      ))
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Performance Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Auto-Grading System</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="p-4 rounded-lg bg-green-50 border border-green-200"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-green-900">Instant Grading</p>
                      <p className="text-sm text-green-700">
                        All tests are automatically graded when students submit. No manual grading required!
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="p-4 rounded-lg bg-blue-50 border border-blue-200"
                >
                  <div className="flex items-start gap-3">
                    <Target className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-900">Accurate Scoring</p>
                      <p className="text-sm text-blue-700">
                        The system compares student answers with correct answers you provided during test creation.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="p-4 rounded-lg bg-purple-50 border border-purple-200"
                >
                  <div className="flex items-start gap-3">
                    <Zap className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-purple-900">Immediate Results</p>
                      <p className="text-sm text-purple-700">
                        Students see their scores immediately after submission, enhancing the learning experience.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    );
  };

  // Enhanced Leaderboard Component
  const EnhancedLeaderboard = () => {
    return (
      <div className="space-y-6">
        {/* Podium for Top 3 */}
        <div className="grid grid-cols-3 gap-4 items-end mb-8">
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-br from-gray-100 to-gray-200 border-gray-300">
              <CardContent className="pt-6 pb-8">
                <div className="relative inline-block mb-4">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center text-white text-2xl font-bold mx-auto border-4 border-white shadow-lg">
                    {leaderboardData[1].name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute -bottom-2 -right-2 h-10 w-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center border-2 border-white shadow-md">
                    <Medal className="h-5 w-5 text-white" />
                  </div>
                </div>
                <h3 className="font-bold mb-1">{leaderboardData[1].name}</h3>
                <p className="text-2xl font-bold text-gray-700">{leaderboardData[1].avgScore}%</p>
                <Badge className="mt-2 bg-gradient-to-r from-gray-300 to-gray-500 text-white">
                  2nd Place
                </Badge>
                <div className="mt-3 flex items-center justify-center gap-2 text-sm">
                  <Zap className="h-4 w-4 text-orange-500" />
                  <span>{leaderboardData[1].streak} streak</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-br from-yellow-100 to-yellow-200 border-yellow-400">
              <CardContent className="pt-6 pb-10">
                <div className="relative inline-block mb-4">
                  <div className="h-24 w-24 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-white text-3xl font-bold mx-auto border-4 border-white shadow-xl">
                    {leaderboardData[0].name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute -top-2 -right-2 h-12 w-12 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center border-2 border-white shadow-lg animate-pulse">
                    <Crown className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="font-bold text-lg mb-1">{leaderboardData[0].name}</h3>
                <p className="text-3xl font-bold text-yellow-700">{leaderboardData[0].avgScore}%</p>
                <Badge className="mt-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-sm">
                  Champion
                </Badge>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <Zap className="h-4 w-4 text-orange-500" />
                  <span className="font-medium">{leaderboardData[0].streak} streak</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-br from-amber-100 to-amber-200 border-amber-400">
              <CardContent className="pt-6 pb-8">
                <div className="relative inline-block mb-4">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-2xl font-bold mx-auto border-4 border-white shadow-lg">
                    {leaderboardData[2].name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute -bottom-2 -right-2 h-10 w-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center border-2 border-white shadow-md">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                </div>
                <h3 className="font-bold mb-1">{leaderboardData[2].name}</h3>
                <p className="text-2xl font-bold text-amber-700">{leaderboardData[2].avgScore}%</p>
                <Badge className="mt-2 bg-gradient-to-r from-amber-400 to-amber-600 text-white">
                  3rd Place
                </Badge>
                <div className="mt-3 flex items-center justify-center gap-2 text-sm">
                  <Zap className="h-4 w-4 text-orange-500" />
                  <span>{leaderboardData[2].streak} streak</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Rest of Leaderboard */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-600" />
                Full Leaderboard
              </CardTitle>
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Search students..."
                  className="w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboardData.slice(3).map((student, index) => (
                <motion.div
                  key={student.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="group p-4 rounded-lg border hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 font-bold text-gray-700">
                          #{student.rank}
                        </div>
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{student.name}</p>
                          <Badge className={getBadgeColor(student.badge)} variant="secondary">
                            {student.badge}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center gap-1">
                            <BookOpen className="h-3 w-3" />
                            {student.totalTests} tests
                          </span>
                          <span className="flex items-center gap-1">
                            <Zap className="h-3 w-3 text-orange-500" />
                            {student.streak} streak
                          </span>
                          {student.improvement !== 0 && (
                            <span className={`flex items-center gap-1 ${
                              student.improvement > 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {student.improvement > 0 ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <TrendingDown className="h-3 w-3" />
                              )}
                              {Math.abs(student.improvement)}%
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold">{student.avgScore}%</p>
                        <p className="text-sm text-muted-foreground">Average</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const StudentView = () => (
    <div className="space-y-6">
      {/* Student Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">{completedTests.length}</div>
            <div className="text-sm text-muted-foreground">Tests Taken</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">91.7%</div>
            <div className="text-sm text-muted-foreground">Average Score</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Crown className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">#4</div>
            <div className="text-sm text-muted-foreground">Class Rank</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Zap className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">5</div>
            <div className="text-sm text-muted-foreground">Win Streak</div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">My Tests</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="analytics">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Tabs value={studentViewMode} onValueChange={(v: any) => setStudentViewMode(v)}>
            <TabsList>
              <TabsTrigger value="available">Available Tests ({availableTests.length})</TabsTrigger>
              <TabsTrigger value="completed">Completed Tests ({completedTests.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="available" className="space-y-4">
              {availableTests.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-muted-foreground">No available tests at the moment</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {availableTests.map((test, index) => (
                    <motion.div
                      key={test.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-lg transition-shadow border-2 border-blue-200">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <Badge className="mb-2 bg-green-100 text-green-800">Available</Badge>
                                <h3 className="font-bold mb-1">{test.title}</h3>
                                <p className="text-sm text-muted-foreground">{test.subject}</p>
                              </div>
                            </div>

                            <div className="space-y-2 text-sm">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span>{test.scheduledDate}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>{test.duration}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <FileText className="h-4 w-4 text-muted-foreground" />
                                <span>{test.questions.length} questions</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Target className="h-4 w-4 text-muted-foreground" />
                                <span>{test.questions.reduce((sum, q) => sum + q.points, 0)} total points</span>
                              </div>
                            </div>

                            <Button 
                              className="w-full" 
                              size="lg"
                              onClick={() => {
                                setSelectedTestId(test.id);
                                setViewMode('take-test');
                                setCurrentTestAnswers({});
                              }}
                            >
                              <PlayCircle className="h-4 w-4 mr-2" />
                              Start Test
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {completedTests.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Trophy className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-muted-foreground">No completed tests yet</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {completedTests.map((test, index) => {
                    // Get student's submission for this test
                    const submission = test.submissions[0]; // Mock - in real app, filter by current student
                    const grade = submission ? getGradeFromPercentage(submission.percentage) : 'N/A';

                    return (
                      <motion.div
                        key={test.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <div className="space-y-3">
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <h3 className="font-bold mb-1">{test.title}</h3>
                                  <p className="text-sm text-muted-foreground">{test.subject}</p>
                                </div>
                                {submission && (
                                  <Badge className={getGradeColor(grade)}>
                                    {grade}
                                  </Badge>
                                )}
                              </div>

                              <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-3 w-3" />
                                  <span>{test.scheduledDate}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Clock className="h-3 w-3" />
                                  <span>{test.duration}</span>
                                </div>
                              </div>

                              {submission && (
                                <>
                                  <div className="space-y-2 pt-2 border-t">
                                    <div className="flex justify-between items-center">
                                      <span className="text-sm">Your Score</span>
                                      <span className="font-bold">{submission.score}/{submission.totalPoints}</span>
                                    </div>
                                    <Progress value={submission.percentage} />
                                    <div className="text-center">
                                      <span className="text-2xl font-bold text-blue-600">{submission.percentage}%</span>
                                    </div>
                                  </div>
                                </>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-4">
          <EnhancedLeaderboard />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Score trends over time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Subject Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { subject: 'Mathematics', score: 94, tests: 8, color: 'bg-blue-500' },
                    { subject: 'Physics', score: 88, tests: 6, color: 'bg-green-500' },
                    { subject: 'Chemistry', score: 92, tests: 4, color: 'bg-purple-500' }
                  ].map((subject) => (
                    <div key={subject.subject} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{subject.subject}</span>
                        <span className="text-sm text-muted-foreground">{subject.tests} tests</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Progress value={subject.score} className="flex-1" />
                        <span className="font-bold text-sm w-12">{subject.score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );

  const TeacherView = () => (
    <AnimatePresence mode="wait">
      {viewMode === 'list' && (
        <motion.div
          key="list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold">Tests & Auto-Grading</h3>
            <Button onClick={() => setViewMode('create')}>
              <Plus className="h-4 w-4 mr-2" />
              Create Test
            </Button>
          </div>

          <Tabs defaultValue="tests">
            <TabsList>
              <TabsTrigger value="tests">My Tests</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
            </TabsList>

            <TabsContent value="tests" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {allTests.map((test, index) => (
                  <motion.div
                    key={test.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <h3 className="font-semibold line-clamp-2">{test.title}</h3>
                            <Badge className={test.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                              {test.isActive ? 'Active' : 'Closed'}
                            </Badge>
                          </div>

                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <BookOpen className="h-3 w-3" />
                              <span>{test.subject}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-3 w-3" />
                              <span>{test.scheduledDate}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-3 w-3" />
                              <span>{test.submitted}/{test.totalStudents} submitted</span>
                            </div>
                          </div>

                          {(test.submitted || 0) > 0 && (
                            <div className="space-y-2 pt-2 border-t">
                              <div className="flex justify-between">
                                <span className="text-sm">Average Score</span>
                                <span className="font-medium">{test.averageScore}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm">Top Score</span>
                                <span className="font-medium">{test.topScore}%</span>
                              </div>
                            </div>
                          )}

                          <div className="flex gap-2 pt-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1"
                              onClick={() => {
                                setSelectedTestId(test.id);
                                setViewMode('view');
                              }}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setSelectedTestId(test.id);
                                setViewMode('analytics');
                              }}
                            >
                              <BarChart3 className="h-3 w-3 mr-1" />
                              Analytics
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleExportTest(test.id)}
                            >
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Overall Test Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-blue-50 rounded-lg">
                      <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-3xl font-bold">{allTests.length}</div>
                      <div className="text-sm text-muted-foreground">Total Tests</div>
                    </div>
                    <div className="text-center p-6 bg-green-50 rounded-lg">
                      <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <div className="text-3xl font-bold">
                        {allTests.reduce((sum, t) => sum + (t.submitted || 0), 0)}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Submissions</div>
                    </div>
                    <div className="text-center p-6 bg-purple-50 rounded-lg">
                      <CheckCircle className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <div className="text-3xl font-bold">100%</div>
                      <div className="text-sm text-muted-foreground">Auto-Graded</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="leaderboard" className="space-y-4">
              <EnhancedLeaderboard />
            </TabsContent>
          </Tabs>
        </motion.div>
      )}

      {viewMode === 'view' && <TestViewInterface />}
      {viewMode === 'create' && <TestCreationInterface />}
      {viewMode === 'analytics' && <TestAnalyticsInterface />}
    </AnimatePresence>
  );

  return (
    <div className="space-y-6">
      {viewMode !== 'take-test' && viewMode !== 'test-result' && (
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">Tests & Grades</h2>
            <p className="text-muted-foreground">
              {userRole === 'student' 
                ? 'Take tests and get instant results with automatic grading'
                : 'Create tests with correct answers - students get automatic grades upon submission'
              }
            </p>
          </div>
        </div>
      )}

      {userRole === 'student' && viewMode === 'list' && <StudentView />}
      {userRole === 'student' && viewMode === 'take-test' && <TakeTestInterface />}
      {userRole === 'student' && viewMode === 'test-result' && <TestResultInterface />}
      {userRole === 'teacher' && <TeacherView />}
    </div>
  );
}
