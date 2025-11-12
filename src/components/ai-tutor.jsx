import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  Mic,
  MicOff,
  Paperclip,
  X,
  Download,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  BookOpen,
  Trophy,
  Clock,
  Sparkles,
  FileText,
  Save,
  CheckCircle,
  Target,
  ArrowLeft,
  Settings,
  Moon,
  Sun,
  Loader2,
  Image as ImageIcon,
  Camera,
  Upload,
  Copy,
  Share2,
  Zap,
  GraduationCap,
  Brain,
  ListChecks,
  Map,
  FileEdit,
  Eye,
  Plus,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface Message {
  id: number;
  type: 'user' | 'tutor';
  content: string;
  timestamp: string;
  imageUrl?: string;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  userAnswer?: number;
}

interface LearningPathItem {
  id: number;
  week: number;
  topic: string;
  description: string;
  duration: string;
  resources: string[];
  completed?: boolean;
}

interface SavedNote {
  id: number;
  title: string;
  content: string;
  timestamp: string;
  tags: string[];
}

export function AITutor() {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // API Configuration Modal
  const [showApiConfig, setShowApiConfig] = useState(false);
  const [openRouterKey, setOpenRouterKey] = useState(localStorage.getItem('openrouter_key') || '');
  const [huggingFaceKey, setHuggingFaceKey] = useState(localStorage.getItem('huggingface_key') || '');
  const [assemblyAIKey, setAssemblyAIKey] = useState(localStorage.getItem('assemblyai_key') || '');

  // Chat state
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'tutor',
      content: 'Hello! I\'m your AI Tutor. I can help you with:\n\n📸 Upload photos of questions for instant solutions\n💬 Answer your doubts in simple English\n🎤 Listen to your spoken questions\n📝 Generate quizzes on any topic\n🎯 Create personalized learning paths\n📚 Generate notes and summaries\n\nHow can I help you today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Photo upload state
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Quiz Generator state
  const [showQuizGenerator, setShowQuizGenerator] = useState(false);
  const [quizTopic, setQuizTopic] = useState('');
  const [quizClass, setQuizClass] = useState('');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Learning Path state
  const [showLearningPath, setShowLearningPath] = useState(false);
  const [learningGoal, setLearningGoal] = useState('');
  const [learningPath, setLearningPath] = useState<LearningPathItem[]>([]);
  const [isGeneratingPath, setIsGeneratingPath] = useState(false);

  // Notes state
  const [showNotesDialog, setShowNotesDialog] = useState(false);
  const [currentNote, setCurrentNote] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [savedNotes, setSavedNotes] = useState<SavedNote[]>([]);
  const [showSavedNotes, setShowSavedNotes] = useState(false);

  // Summary Generator state
  const [showSummaryGenerator, setShowSummaryGenerator] = useState(false);
  const [summaryTopic, setSummaryTopic] = useState('');
  const [generatedSummary, setGeneratedSummary] = useState('');
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  // Stats
  const stats = {
    questionsAsked: messages.filter(m => m.type === 'user').length,
    quizzesCompleted: 0,
    notesCreated: savedNotes.length,
    learningPaths: learningPath.length > 0 ? 1 : 0
  };

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Save API keys to localStorage
  const saveApiKeys = () => {
    localStorage.setItem('openrouter_key', openRouterKey);
    localStorage.setItem('huggingface_key', huggingFaceKey);
    localStorage.setItem('assemblyai_key', assemblyAIKey);
    setShowApiConfig(false);
    toast.success('API keys saved successfully!');
  };

  // Check if APIs are configured
  const isApiConfigured = () => {
    return openRouterKey && huggingFaceKey;
  };

  // Call OpenRouter API
  const callOpenRouterAPI = async (prompt: string, imageUrl?: string) => {
    if (!openRouterKey) {
      toast.error('Please configure OpenRouter API key in settings');
      return null;
    }

    try {
      const messages = imageUrl 
        ? [
            {
              role: 'user',
              content: [
                { type: 'text', text: prompt },
                { type: 'image_url', image_url: { url: imageUrl } }
              ]
            }
          ]
        : [{ role: 'user', content: prompt }];

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openRouterKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
        },
        body: JSON.stringify({
          model: 'openai/gpt-3.5-turbo',
          messages: messages,
          temperature: 0.7,
        })
      });

      if (!response.ok) {
        throw new Error('OpenRouter API request failed');
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('OpenRouter API Error:', error);
      toast.error('Failed to get AI response. Please check your API key.');
      return null;
    }
  };

  // Call Hugging Face API for image analysis
  const callHuggingFaceVision = async (imageData: string) => {
    if (!huggingFaceKey) {
      toast.error('Please configure Hugging Face API key in settings');
      return null;
    }

    try {
      // Using Hugging Face's vision model for image description
      const response = await fetch(
        'https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-large',
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${huggingFaceKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ inputs: imageData })
        }
      );

      if (!response.ok) {
        throw new Error('Hugging Face API request failed');
      }

      const data = await response.json();
      return data[0]?.generated_text || 'Unable to analyze image';
    } catch (error) {
      console.error('Hugging Face API Error:', error);
      toast.error('Failed to analyze image. Please check your API key.');
      return null;
    }
  };

  // Transcribe audio using AssemblyAI
  const transcribeAudio = async (audioBlob: Blob) => {
    if (!assemblyAIKey) {
      toast.error('Please configure AssemblyAI API key in settings');
      return null;
    }

    try {
      // Step 1: Upload audio file
      const uploadResponse = await fetch('https://api.assemblyai.com/v2/upload', {
        method: 'POST',
        headers: {
          'authorization': assemblyAIKey,
        },
        body: audioBlob
      });

      const { upload_url } = await uploadResponse.json();

      // Step 2: Request transcription
      const transcriptResponse = await fetch('https://api.assemblyai.com/v2/transcript', {
        method: 'POST',
        headers: {
          'authorization': assemblyAIKey,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          audio_url: upload_url,
          language_code: 'en'
        })
      });

      const { id } = await transcriptResponse.json();

      // Step 3: Poll for completion
      let transcriptData;
      while (true) {
        const pollingResponse = await fetch(`https://api.assemblyai.com/v2/transcript/${id}`, {
          headers: {
            'authorization': assemblyAIKey,
          }
        });
        transcriptData = await pollingResponse.json();

        if (transcriptData.status === 'completed') {
          return transcriptData.text;
        } else if (transcriptData.status === 'error') {
          throw new Error('Transcription failed');
        }

        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    } catch (error) {
      console.error('AssemblyAI Error:', error);
      toast.error('Failed to transcribe audio. Using mock transcription.');
      // Return mock transcription as fallback
      return 'How do I solve quadratic equations?';
    }
  };

  // Handle send message
  const handleSendMessage = async () => {
    if (!inputText.trim() || isSending) return;

    if (!isApiConfigured()) {
      toast.error('Please configure API keys first');
      setShowApiConfig(true);
      return;
    }

    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsSending(true);
    setIsTyping(true);

    // Get AI response
    const aiResponse = await callOpenRouterAPI(
      `Please explain this in simple English suitable for students: ${inputText}`
    );

    setIsTyping(false);
    setIsSending(false);

    if (aiResponse) {
      const tutorMessage: Message = {
        id: messages.length + 2,
        type: 'tutor',
        content: aiResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, tutorMessage]);
    }
  };

  // Handle photo upload
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const imageData = reader.result as string;
        setUploadedImage(imageData);
        await analyzeImage(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (imageData: string) => {
    if (!isApiConfigured()) {
      toast.error('Please configure API keys first');
      setShowApiConfig(true);
      return;
    }

    setIsAnalyzingImage(true);

    // Add user message with image
    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: 'Please solve this question from the image',
      imageUrl: imageData,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Get AI response with vision
    const aiResponse = await callOpenRouterAPI(
      'Please analyze this image and provide a detailed solution in simple English. If it contains a math problem, solve it step by step. If it\'s a diagram, explain it clearly. If it\'s text, summarize and explain the key concepts.',
      imageData
    );

    setIsAnalyzingImage(false);
    setIsTyping(false);
    setUploadedImage(null);

    if (aiResponse) {
      const tutorMessage: Message = {
        id: messages.length + 2,
        type: 'tutor',
        content: aiResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, tutorMessage]);
    }
  };

  // Handle voice recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setAudioBlob(audioBlob);
        await handleTranscription(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => {
          if (prev >= 60) {
            stopRecording();
            return 60;
          }
          return prev + 1;
        });
      }, 1000);

      toast.info('Recording started (max 60 seconds)');
    } catch (error) {
      console.error('Recording error:', error);
      toast.error('Failed to access microphone');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    }
  };

  const handleTranscription = async (audioBlob: Blob) => {
    setIsTranscribing(true);
    
    const transcription = await transcribeAudio(audioBlob);
    
    setIsTranscribing(false);

    if (transcription) {
      setInputText(transcription);
      toast.success('Voice transcribed! Click send to ask your question.');
    }
  };

  // Generate Quiz
  const handleGenerateQuiz = async () => {
    if (!quizTopic.trim() || !quizClass) {
      toast.error('Please enter both topic and class');
      return;
    }

    if (!isApiConfigured()) {
      toast.error('Please configure API keys first');
      setShowApiConfig(true);
      return;
    }

    setIsGeneratingQuiz(true);

    const prompt = `Generate 5 multiple choice questions for Class ${quizClass} students on the topic "${quizTopic}". 
Format each question as:
QUESTION: [question text]
A) [option A]
B) [option B]
C) [option C]
D) [option D]
CORRECT: [A/B/C/D]
EXPLANATION: [brief explanation in simple English]

Make the questions appropriate for Class ${quizClass} level and explain answers in simple English.`;

    const response = await callOpenRouterAPI(prompt);

    if (response) {
      // Parse the response to extract questions
      const questions = parseQuizResponse(response);
      setQuizQuestions(questions);
      toast.success(`Generated ${questions.length} questions!`);
    }

    setIsGeneratingQuiz(false);
  };

  const parseQuizResponse = (response: string): QuizQuestion[] => {
    const questions: QuizQuestion[] = [];
    const questionBlocks = response.split('QUESTION:').filter(q => q.trim());

    questionBlocks.forEach((block, index) => {
      const lines = block.split('\n').filter(l => l.trim());
      if (lines.length < 6) return;

      const questionText = lines[0].trim();
      const options: string[] = [];
      let correctAnswer = 0;
      let explanation = '';

      lines.forEach(line => {
        if (line.match(/^[A-D]\)/)) {
          options.push(line.substring(2).trim());
        } else if (line.startsWith('CORRECT:')) {
          const answer = line.substring(8).trim();
          correctAnswer = ['A', 'B', 'C', 'D'].indexOf(answer);
        } else if (line.startsWith('EXPLANATION:')) {
          explanation = line.substring(12).trim();
        }
      });

      if (questionText && options.length === 4) {
        questions.push({
          id: index + 1,
          question: questionText,
          options,
          correctAnswer: correctAnswer >= 0 ? correctAnswer : 0,
          explanation
        });
      }
    });

    // Fallback if parsing fails
    if (questions.length === 0) {
      return [
        {
          id: 1,
          question: `Sample question about ${quizTopic}`,
          options: ['Option A', 'Option B', 'Option C', 'Option D'],
          correctAnswer: 0,
          explanation: 'This is a sample explanation.'
        }
      ];
    }

    return questions;
  };

  // Handle quiz answer selection
  const handleQuizAnswer = (questionId: number, answerIndex: number) => {
    if (quizSubmitted) return;
    setQuizQuestions(prev => prev.map(q => 
      q.id === questionId ? { ...q, userAnswer: answerIndex } : q
    ));
  };

  // Submit quiz
  const handleSubmitQuiz = () => {
    const unanswered = quizQuestions.filter(q => q.userAnswer === undefined);
    if (unanswered.length > 0) {
      toast.error(`Please answer all questions (${unanswered.length} remaining)`);
      return;
    }

    setQuizSubmitted(true);
    const correct = quizQuestions.filter(q => q.userAnswer === q.correctAnswer).length;
    const total = quizQuestions.length;
    const score = Math.round((correct / total) * 100);
    toast.success(`Quiz completed! Score: ${correct}/${total} (${score}%)`);
  };

  // Generate Learning Path
  const handleGenerateLearningPath = async () => {
    if (!learningGoal.trim()) {
      toast.error('Please enter your learning goal');
      return;
    }

    if (!isApiConfigured()) {
      toast.error('Please configure API keys first');
      setShowApiConfig(true);
      return;
    }

    setIsGeneratingPath(true);

    const prompt = `Create a detailed 12-week learning plan for a student who wants to "${learningGoal}". 
For each week, provide:
WEEK [number]: [Topic Title]
DESCRIPTION: [Brief description of what will be learned]
DURATION: [Estimated hours per week]
RESOURCES: [Recommended study materials]

Make it practical, achievable, and explain everything in simple English suitable for students.`;

    const response = await callOpenRouterAPI(prompt);

    if (response) {
      const path = parseLearningPath(response);
      setLearningPath(path);
      toast.success('Learning path created successfully!');
    }

    setIsGeneratingPath(false);
  };

  const parseLearningPath = (response: string): LearningPathItem[] => {
    const items: LearningPathItem[] = [];
    const weekBlocks = response.split(/WEEK\s+\d+:/).filter(w => w.trim());

    weekBlocks.forEach((block, index) => {
      const lines = block.split('\n').filter(l => l.trim());
      if (lines.length === 0) return;

      const topic = lines[0].trim();
      let description = '';
      let duration = '5-6 hours';
      const resources: string[] = [];

      lines.forEach(line => {
        if (line.startsWith('DESCRIPTION:')) {
          description = line.substring(12).trim();
        } else if (line.startsWith('DURATION:')) {
          duration = line.substring(9).trim();
        } else if (line.startsWith('RESOURCES:')) {
          const resourcesText = line.substring(10).trim();
          resources.push(...resourcesText.split(',').map(r => r.trim()));
        }
      });

      items.push({
        id: index + 1,
        week: index + 1,
        topic: topic || `Week ${index + 1} Learning`,
        description: description || 'Focus on building strong fundamentals',
        duration,
        resources: resources.length > 0 ? resources : ['Textbook chapters', 'Practice problems', 'Video tutorials'],
        completed: false
      });
    });

    // Ensure we have at least 8 weeks
    while (items.length < 8) {
      items.push({
        id: items.length + 1,
        week: items.length + 1,
        topic: `Week ${items.length + 1} - Advanced Topics`,
        description: 'Continue building on previous concepts',
        duration: '5-6 hours',
        resources: ['Study materials', 'Practice exercises'],
        completed: false
      });
    }

    return items.slice(0, 12);
  };

  // Generate Summary
  const handleGenerateSummary = async () => {
    if (!summaryTopic.trim()) {
      toast.error('Please enter a topic');
      return;
    }

    if (!isApiConfigured()) {
      toast.error('Please configure API keys first');
      setShowApiConfig(true);
      return;
    }

    setIsGeneratingSummary(true);

    const prompt = `Create a comprehensive but concise summary about "${summaryTopic}" in simple English suitable for students. Include:
1. Key concepts and definitions
2. Important points to remember
3. Common examples
4. Practice tips

Keep it clear and easy to understand.`;

    const response = await callOpenRouterAPI(prompt);

    if (response) {
      setGeneratedSummary(response);
      toast.success('Summary generated successfully!');
    }

    setIsGeneratingSummary(false);
  };

  // Save note
  const handleSaveNote = () => {
    if (!noteTitle.trim() || !currentNote.trim()) {
      toast.error('Please enter both title and content');
      return;
    }

    const newNote: SavedNote = {
      id: Date.now(),
      title: noteTitle,
      content: currentNote,
      timestamp: new Date().toLocaleDateString(),
      tags: [quizTopic || 'general']
    };

    setSavedNotes(prev => [newNote, ...prev]);
    setNoteTitle('');
    setCurrentNote('');
    setShowNotesDialog(false);
    toast.success('Note saved successfully!');
  };

  // Copy to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  // Download as PDF (mock)
  const downloadAsPDF = (content: string, filename: string) => {
    // In a real implementation, use a library like jsPDF
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.txt`;
    a.click();
    toast.success(`${filename} downloaded!`);
  };

  const themeClasses = isDarkMode 
    ? 'bg-gray-900 text-gray-100' 
    : 'bg-[#FAFAFB] text-[#0F172A]';

  const cardClasses = isDarkMode
    ? 'bg-gray-800 border-gray-700'
    : 'bg-white border-gray-200';

  return (
    <div className={`min-h-screen ${themeClasses} transition-colors duration-300`}>
      {/* Top Bar - Fixed */}
      <div className={`border-b ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} fixed top-0 left-0 right-0 z-50 shadow-sm`}>
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-3 items-center gap-4">
            {/* Left Section */}
            <div className="flex items-center justify-start">
              <Button variant="ghost" className="gap-2 hover:bg-transparent">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline font-medium">Back to Dashboard</span>
                <span className="sm:hidden font-medium">Back</span>
              </Button>
            </div>
            
            {/* Center Section */}
            <div className="flex items-center justify-center gap-2">
              <Brain className="h-6 w-6 text-[#FFB703] flex-shrink-0" />
              <h1 className="text-xl sm:text-2xl font-semibold whitespace-nowrap">AI Tutor</h1>
            </div>
            
            {/* Right Section */}
            <div className="flex items-center justify-end gap-2 sm:gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="rounded-full flex-shrink-0"
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full flex-shrink-0"
                onClick={() => setShowApiConfig(true)}
              >
                <Settings className="h-5 w-5" />
              </Button>
              <Avatar className="h-9 w-9 flex-shrink-0">
                <AvatarFallback className="bg-[#FFB703] text-white">
                  <User className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>
      
      {/* Spacer for fixed header */}
      <div className="h-[73px]"></div>

      {/* Main Content - Full Width Split Layout */}
      <div className="flex h-[calc(100vh-73px)]">
        {/* Left Sidebar - Stats & Tools */}
        <div className={`w-80 flex-shrink-0 border-r ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-[#F8F9FB]'} overflow-y-auto`}>
          <div className="p-6 space-y-6">
            {/* API Configuration Warning */}
            {!isApiConfigured() && (
              <div className="p-4 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20 rounded-lg mb-4">
                <div className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-amber-900 dark:text-amber-100">API Setup Required</p>
                    <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">Configure your API keys to enable AI features</p>
                    <Button 
                      size="sm" 
                      onClick={() => setShowApiConfig(true)}
                      className="mt-2 bg-amber-600 hover:bg-amber-700 h-8 text-xs"
                    >
                      Configure Now
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Stats Card */}
            <Card className={`${cardClasses} shadow-md rounded-xl`}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Trophy className="h-5 w-5 text-[#FFB703]" />
                  Your Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{stats.questionsAsked}</div>
                    <div className="text-xs text-muted-foreground mt-1">Questions</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{stats.quizzesCompleted}</div>
                    <div className="text-xs text-muted-foreground mt-1">Quizzes</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{stats.notesCreated}</div>
                    <div className="text-xs text-muted-foreground mt-1">Notes</div>
                  </div>
                  <div className="text-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-amber-600">{stats.learningPaths}</div>
                    <div className="text-xs text-muted-foreground mt-1">Paths</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Tools */}
            <Card className={`${cardClasses} shadow-md rounded-xl`}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Sparkles className="h-5 w-5 text-[#FFB703]" />
                  AI Tools
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  onClick={() => setShowQuizGenerator(true)}
                  variant="outline"
                  className="w-full justify-start gap-3 h-auto py-3 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                  <div className="w-9 h-9 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ListChecks className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <div className="font-medium text-sm">Quiz Generator</div>
                    <div className="text-xs text-muted-foreground">Create practice quizzes</div>
                  </div>
                </Button>

                <Button
                  onClick={() => setShowLearningPath(true)}
                  variant="outline"
                  className="w-full justify-start gap-3 h-auto py-3 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                >
                  <div className="w-9 h-9 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Map className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <div className="font-medium text-sm">Learning Path</div>
                    <div className="text-xs text-muted-foreground">Plan your studies</div>
                  </div>
                </Button>

                <Button
                  onClick={() => setShowSummaryGenerator(true)}
                  variant="outline"
                  className="w-full justify-start gap-3 h-auto py-3 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
                >
                  <div className="w-9 h-9 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileEdit className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <div className="font-medium text-sm">Summary Generator</div>
                    <div className="text-xs text-muted-foreground">Create topic summaries</div>
                  </div>
                </Button>

                <Button
                  onClick={() => setShowNotesDialog(true)}
                  variant="outline"
                  className="w-full justify-start gap-3 h-auto py-3 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                >
                  <div className="w-9 h-9 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="h-4 w-4 text-amber-600" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <div className="font-medium text-sm">My Notes</div>
                    <div className="text-xs text-muted-foreground">Save & manage notes</div>
                  </div>
                </Button>
              </CardContent>
            </Card>

            {/* Saved Notes Preview */}
            {savedNotes.length > 0 && (
              <Card className={`${cardClasses} shadow-md rounded-xl`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <BookOpen className="h-5 w-5 text-[#FFB703]" />
                      Recent Notes
                    </CardTitle>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setShowSavedNotes(true)}
                      className="h-7 text-xs"
                    >
                      View All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {savedNotes.slice(0, 3).map(note => (
                    <div
                      key={note.id}
                      className={`p-3 rounded-lg border ${isDarkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'} cursor-pointer transition-colors`}
                      onClick={() => {
                        setNoteTitle(note.title);
                        setCurrentNote(note.content);
                        setShowNotesDialog(true);
                      }}
                    >
                      <h4 className="text-sm font-medium mb-1">{note.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">{note.content}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">{note.tags[0]}</Badge>
                        <span className="text-xs text-muted-foreground">{note.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Right Side - ChatGPT-like Chat Interface */}
        <div className={`flex-1 flex flex-col ${isDarkMode ? 'bg-gray-900' : 'bg-[#F8F9FB]'}`}>
          {/* Chat Header */}
          <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} flex items-center justify-between`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFB703] to-[#F4A261] flex items-center justify-center">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-base">AI Tutor Assistant</h3>
                <p className="text-xs text-muted-foreground">Always here to help you learn</p>
              </div>
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Online
            </Badge>
          </div>

          {/* Chat Messages Area - Scrollable */}
          <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
            <div className="max-w-4xl mx-auto px-6 py-6">
              <AnimatePresence mode="popLayout">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="mb-6"
                  >
                    {message.type === 'tutor' ? (
                      // AI Message
                      <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFB703] to-[#F4A261] flex items-center justify-center flex-shrink-0">
                          <Bot className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className={`rounded-2xl p-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                            <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                          </div>
                          <div className="flex items-center gap-3 px-2">
                            <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(message.content)}
                              className="h-7 text-xs gap-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                            >
                              <Copy className="h-3 w-3" />
                              Copy
                            </Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      // User Message
                      <div className="flex gap-4 items-start justify-end">
                        <div className="flex-1 flex flex-col items-end space-y-2">
                          {message.imageUrl && (
                            <div className="rounded-xl overflow-hidden border max-w-sm shadow-sm">
                              <img src={message.imageUrl} alt="Uploaded" className="w-full h-auto" />
                            </div>
                          )}
                          <div className="bg-gradient-to-br from-[#FFB703] to-[#F4A261] rounded-2xl p-4 max-w-2xl shadow-sm">
                            <p className="text-sm leading-relaxed text-white whitespace-pre-line">{message.content}</p>
                          </div>
                          <span className="text-xs text-muted-foreground px-2">{message.timestamp}</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                          <User className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-4 items-start mb-6"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFB703] to-[#F4A261] flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className={`rounded-2xl p-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                    <div className="flex gap-1">
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1, delay: 0 }}
                        className="w-2 h-2 bg-gray-400 rounded-full"
                      />
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                        className="w-2 h-2 bg-gray-400 rounded-full"
                      />
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                        className="w-2 h-2 bg-gray-400 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={chatEndRef} />
            </div>
          </div>

          {/* Input Area - Fixed at Bottom */}
          <div className={`border-t ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
            <div className="max-w-4xl mx-auto px-6 py-4">
              {/* Status Messages */}
              <AnimatePresence>
                {isTranscribing && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center gap-2"
                  >
                    <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                    <span className="text-sm text-blue-700 dark:text-blue-300">Transcribing your voice...</span>
                  </motion.div>
                )}
                
                {isRecording && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-sm text-red-700 dark:text-red-300 font-medium">Recording...</span>
                      </div>
                      <span className="text-sm text-red-700 dark:text-red-300">{recordingTime}s / 60s</span>
                    </div>
                    <div className="flex gap-1 items-end h-6">
                      {[...Array(40)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ height: ['30%', '100%', '30%'] }}
                          transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.02 }}
                          className="flex-1 bg-red-500 rounded-sm"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {isAnalyzingImage && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center gap-2"
                  >
                    <Loader2 className="h-4 w-4 animate-spin text-purple-600" />
                    <span className="text-sm text-purple-700 dark:text-purple-300">Analyzing image...</span>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Input Box */}
              <div className={`flex items-end gap-3 p-3 rounded-2xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                {/* Camera Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-xl h-11 w-11 flex-shrink-0 hover:bg-gray-200 dark:hover:bg-gray-600"
                  disabled={isAnalyzingImage}
                  title="Upload image"
                >
                  <Camera className="h-5 w-5" />
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                
                {/* Voice Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`rounded-xl h-11 w-11 flex-shrink-0 ${isRecording ? 'bg-red-500 hover:bg-red-600 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                  disabled={isTranscribing}
                  title="Voice input"
                >
                  {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </Button>
                
                {/* Text Input */}
                <Textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Type your question, or use camera/mic... (Press Enter to send)"
                  className={`flex-1 min-h-[44px] max-h-32 resize-none border-0 focus-visible:ring-0 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}
                  disabled={isRecording || isTranscribing || isAnalyzingImage}
                />
                
                {/* Send Button */}
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim() || isSending || isRecording}
                  className="rounded-xl h-11 w-11 flex-shrink-0 bg-gradient-to-br from-[#FFB703] to-[#F4A261] hover:from-[#F4A261] hover:to-[#FFB703] text-white shadow-md disabled:opacity-50"
                  size="icon"
                  title="Send message"
                >
                  {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                </Button>
              </div>
              
              {/* Helper Text */}
              <div className="flex items-center justify-center gap-3 mt-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Camera className="h-3 w-3" />
                  <span>Photo</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Mic className="h-3 w-3" />
                  <span>Voice</span>
                </div>
                <span>•</span>
                <span>Press Enter to send, Shift+Enter for new line</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* API Configuration Dialog */}
      <Dialog open={showApiConfig} onOpenChange={setShowApiConfig}>
        <DialogContent className="max-w-2xl">
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-[#F59E0B]" />
            API Configuration
          </DialogTitle>
          <DialogDescription>
            Configure your API keys to enable AI-powered features
          </DialogDescription>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="openrouter">OpenRouter API Key *</Label>
              <Input
                id="openrouter"
                type="password"
                value={openRouterKey}
                onChange={(e) => setOpenRouterKey(e.target.value)}
                placeholder="sk-or-v1-..."
                className="rounded-xl"
              />
              <p className="text-xs text-muted-foreground">
                Get your key from <a href="https://openrouter.ai" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">openrouter.ai</a>
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="huggingface">Hugging Face API Key *</Label>
              <Input
                id="huggingface"
                type="password"
                value={huggingFaceKey}
                onChange={(e) => setHuggingFaceKey(e.target.value)}
                placeholder="hf_..."
                className="rounded-xl"
              />
              <p className="text-xs text-muted-foreground">
                Get your key from <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">huggingface.co</a>
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="assemblyai">AssemblyAI API Key (Optional)</Label>
              <Input
                id="assemblyai"
                type="password"
                value={assemblyAIKey}
                onChange={(e) => setAssemblyAIKey(e.target.value)}
                placeholder="..."
                className="rounded-xl"
              />
              <p className="text-xs text-muted-foreground">
                Get your key from <a href="https://www.assemblyai.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">assemblyai.com</a> (for voice transcription)
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowApiConfig(false)}
                className="flex-1 rounded-xl"
              >
                Cancel
              </Button>
              <Button
                onClick={saveApiKeys}
                disabled={!openRouterKey || !huggingFaceKey}
                className="flex-1 bg-[#F59E0B] hover:bg-[#D97706] rounded-xl"
              >
                Save API Keys
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Quiz Generator Dialog */}
      <Dialog open={showQuizGenerator} onOpenChange={setShowQuizGenerator}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogTitle className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-[#F59E0B]" />
            Quiz Generator
          </DialogTitle>
          <DialogDescription>
            Generate custom quizzes on any topic for your class level
          </DialogDescription>

          <Tabs defaultValue="generate" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="generate">Generate Quiz</TabsTrigger>
              <TabsTrigger value="questions" disabled={quizQuestions.length === 0}>
                Questions ({quizQuestions.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="generate" className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="topic">Topic</Label>
                  <Input
                    id="topic"
                    value={quizTopic}
                    onChange={(e) => setQuizTopic(e.target.value)}
                    placeholder="e.g., Quadratic Equations, Photosynthesis, World War II"
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="class">Class/Grade</Label>
                  <Select value={quizClass} onValueChange={setQuizClass}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      {[6, 7, 8, 9, 10, 11, 12].map(cls => (
                        <SelectItem key={cls} value={cls.toString()}>
                          Class {cls}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleGenerateQuiz}
                  disabled={isGeneratingQuiz}
                  className="w-full bg-[#F59E0B] hover:bg-[#D97706] rounded-xl"
                >
                  {isGeneratingQuiz ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating Quiz...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Quiz
                    </>
                  )}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="questions" className="space-y-4">
              {quizQuestions.map((question, qIndex) => (
                <Card key={question.id} className="border-2">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#F59E0B] text-white flex items-center justify-center flex-shrink-0 text-sm">
                        {qIndex + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium mb-4">{question.question}</h4>
                        
                        <div className="space-y-2">
                          {question.options.map((option, oIndex) => {
                            const isSelected = question.userAnswer === oIndex;
                            const isCorrect = question.correctAnswer === oIndex;
                            const showFeedback = quizSubmitted;
                            
                            return (
                              <button
                                key={oIndex}
                                onClick={() => handleQuizAnswer(question.id, oIndex)}
                                disabled={quizSubmitted}
                                className={`w-full p-3 rounded-xl border-2 text-left transition-all text-sm ${
                                  showFeedback && isCorrect
                                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                                    : showFeedback && isSelected && !isCorrect
                                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                    : isSelected
                                    ? 'border-[#F59E0B] bg-orange-50 dark:bg-orange-900/20'
                                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span>{option}</span>
                                  {showFeedback && isCorrect && (
                                    <CheckCircle className="h-5 w-5 text-green-600" />
                                  )}
                                  {showFeedback && isSelected && !isCorrect && (
                                    <X className="h-5 w-5 text-red-600" />
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {quizSubmitted && question.explanation && (
                          <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <p className="text-sm font-medium mb-1">Explanation:</p>
                            <p className="text-sm text-muted-foreground">{question.explanation}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {quizQuestions.length > 0 && (
                <div className="flex gap-3">
                  {!quizSubmitted ? (
                    <>
                      <Button
                        onClick={() => {
                          setShowQuizGenerator(false);
                          setQuizQuestions([]);
                          setQuizTopic('');
                          setQuizClass('');
                        }}
                        variant="outline"
                        className="flex-1 rounded-xl"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSubmitQuiz}
                        className="flex-1 bg-[#F59E0B] hover:bg-[#D97706] rounded-xl"
                      >
                        Submit Quiz
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        onClick={() => downloadAsPDF(
                          JSON.stringify(quizQuestions, null, 2),
                          `Quiz-${quizTopic}`
                        )}
                        variant="outline"
                        className="flex-1 rounded-xl"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      <Button
                        onClick={() => {
                          setQuizSubmitted(false);
                          setQuizQuestions(prev => prev.map(q => ({ ...q, userAnswer: undefined })));
                        }}
                        className="flex-1 bg-[#F59E0B] hover:bg-[#D97706] rounded-xl"
                      >
                        Retry Quiz
                      </Button>
                    </>
                  )}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Learning Path Dialog */}
      <Dialog open={showLearningPath} onOpenChange={setShowLearningPath}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogTitle className="flex items-center gap-2">
            <Map className="h-5 w-5 text-[#F59E0B]" />
            Personalized Learning Path
          </DialogTitle>
          <DialogDescription>
            Create a customized learning plan based on your goals
          </DialogDescription>

          <div className="space-y-6">
            {learningPath.length === 0 ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="goal">Your Learning Goal</Label>
                  <Textarea
                    id="goal"
                    value={learningGoal}
                    onChange={(e) => setLearningGoal(e.target.value)}
                    placeholder="e.g., I want to top in Class 10 Mathematics
or: Master Python programming for web development
or: Prepare for JEE Main Physics"
                    className="min-h-[100px] rounded-xl"
                  />
                </div>

                <Button
                  onClick={handleGenerateLearningPath}
                  disabled={isGeneratingPath}
                  className="w-full bg-[#F59E0B] hover:bg-[#D97706] rounded-xl"
                >
                  {isGeneratingPath ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creating Your Learning Path...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Learning Path
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 p-4 rounded-xl">
                  <h3 className="font-semibold mb-2">Your Goal: {learningGoal}</h3>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{learningPath.length} Weeks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>5-6 hours/week</span>
                    </div>
                  </div>
                </div>

                <ScrollArea className="max-h-[400px]">
                  <div className="space-y-3 pr-4">
                    {learningPath.map((item, index) => (
                      <Card key={item.id} className={item.completed ? 'border-green-500' : ''}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                              item.completed 
                                ? 'bg-green-500 text-white' 
                                : 'bg-purple-100 dark:bg-purple-900/30 text-purple-600'
                            }`}>
                              {item.completed ? <CheckCircle className="h-5 w-5" /> : <span className="font-semibold">{item.week}</span>}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">Week {item.week}: {item.topic}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                                <Clock className="h-3 w-3" />
                                <span>{item.duration}</span>
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {item.resources.map((resource, idx) => (
                                  <Badge key={idx} variant="outline" className="text-xs">
                                    {resource}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>

                <div className="flex gap-3">
                  <Button
                    onClick={() => downloadAsPDF(
                      learningPath.map(item => 
                        `Week ${item.week}: ${item.topic}\n${item.description}\nDuration: ${item.duration}\nResources: ${item.resources.join(', ')}\n\n`
                      ).join(''),
                      `Learning-Path-${Date.now()}`
                    )}
                    variant="outline"
                    className="flex-1 rounded-xl"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Plan
                  </Button>
                  <Button
                    onClick={() => {
                      setLearningPath([]);
                      setLearningGoal('');
                    }}
                    className="flex-1 bg-[#F59E0B] hover:bg-[#D97706] rounded-xl"
                  >
                    Create New Plan
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Summary Generator Dialog */}
      <Dialog open={showSummaryGenerator} onOpenChange={setShowSummaryGenerator}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogTitle className="flex items-center gap-2">
            <FileEdit className="h-5 w-5 text-[#F59E0B]" />
            Summary Generator
          </DialogTitle>
          <DialogDescription>
            Generate concise summaries on any topic
          </DialogDescription>

          <div className="space-y-4">
            {!generatedSummary ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="summary-topic">Topic</Label>
                  <Input
                    id="summary-topic"
                    value={summaryTopic}
                    onChange={(e) => setSummaryTopic(e.target.value)}
                    placeholder="e.g., Photosynthesis, Newton's Laws, French Revolution"
                    className="rounded-xl"
                  />
                </div>

                <Button
                  onClick={handleGenerateSummary}
                  disabled={isGeneratingSummary}
                  className="w-full bg-[#F59E0B] hover:bg-[#D97706] rounded-xl"
                >
                  {isGeneratingSummary ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating Summary...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Summary
                    </>
                  )}
                </Button>
              </>
            ) : (
              <>
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="text-lg">Summary: {summaryTopic}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <p className="whitespace-pre-line">{generatedSummary}</p>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button
                    onClick={() => copyToClipboard(generatedSummary)}
                    variant="outline"
                    className="flex-1 rounded-xl"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                  <Button
                    onClick={() => downloadAsPDF(generatedSummary, `Summary-${summaryTopic}`)}
                    variant="outline"
                    className="flex-1 rounded-xl"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button
                    onClick={() => {
                      setGeneratedSummary('');
                      setSummaryTopic('');
                    }}
                    className="flex-1 bg-[#F59E0B] hover:bg-[#D97706] rounded-xl"
                  >
                    New Summary
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Notes Dialog */}
      <Dialog open={showNotesDialog} onOpenChange={setShowNotesDialog}>
        <DialogContent className="max-w-2xl">
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#F59E0B]" />
            {noteTitle ? 'Edit Note' : 'Create Note'}
          </DialogTitle>
          <DialogDescription>
            Save important points and insights from your learning
          </DialogDescription>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="note-title">Title</Label>
              <Input
                id="note-title"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="Note title..."
                className="rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="note-content">Content</Label>
              <Textarea
                id="note-content"
                value={currentNote}
                onChange={(e) => setCurrentNote(e.target.value)}
                placeholder="Write your notes here..."
                className="min-h-[200px] rounded-xl"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setShowNotesDialog(false);
                  setNoteTitle('');
                  setCurrentNote('');
                }}
                variant="outline"
                className="flex-1 rounded-xl"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveNote}
                className="flex-1 bg-[#F59E0B] hover:bg-[#D97706] rounded-xl"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Note
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Saved Notes Dialog */}
      <Dialog open={showSavedNotes} onOpenChange={setShowSavedNotes}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#F59E0B]" />
            My Saved Notes
          </DialogTitle>
          <DialogDescription>
            All your saved notes and summaries
          </DialogDescription>

          <ScrollArea className="max-h-[500px]">
            <div className="space-y-3 pr-4">
              {savedNotes.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">No notes saved yet</p>
                </div>
              ) : (
                savedNotes.map(note => (
                  <Card key={note.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold">{note.title}</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSavedNotes(prev => prev.filter(n => n.id !== note.id));
                            toast.success('Note deleted');
                          }}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{note.content}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          {note.tags.map((tag, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">{note.timestamp}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}
