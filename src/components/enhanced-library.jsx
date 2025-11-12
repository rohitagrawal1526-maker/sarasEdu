import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Search, 
  Filter, 
  BookOpen, 
  Video, 
  FileText, 
  Download, 
  Eye, 
  Bot, 
  Send,
  User,
  Star,
  Clock,
  Bookmark,
  MessageCircle
} from 'lucide-react';

export function EnhancedLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      type: 'ai' as 'ai' | 'user',
      content: 'Hello! I\'m your AI Study Assistant. I can help you find resources, recommend study materials, or answer questions about any topic. How can I assist you today?',
      time: '10:30 AM'
    }
  ]);

  const resources = [
    {
      id: 1,
      title: 'Advanced Calculus Textbook',
      type: 'book',
      author: 'Dr. James Stewart',
      size: '15.2 MB',
      format: 'PDF',
      rating: 4.8,
      downloads: 1240,
      category: 'Books',
      course: 'Mathematics',
      lastUpdated: '2024-09-10',
      description: 'Comprehensive guide to calculus concepts and applications'
    },
    {
      id: 2,
      title: 'Physics Laws Video Series',
      type: 'video',
      author: 'Prof. Richard Feynman',
      size: '2.1 GB',
      format: 'MP4',
      rating: 4.9,
      downloads: 856,
      category: 'Videos',
      course: 'Physics',
      lastUpdated: '2024-09-12',
      description: 'Complete video series covering fundamental physics laws'
    },
    {
      id: 3,
      title: 'Data Structures Notes',
      type: 'notes',
      author: 'MIT OpenCourseWare',
      size: '3.4 MB',
      format: 'PDF',
      rating: 4.7,
      downloads: 2156,
      category: 'Notes',
      course: 'Computer Science',
      lastUpdated: '2024-09-08',
      description: 'Detailed notes on algorithms and data structures'
    },
    {
      id: 4,
      title: 'Machine Learning Research Papers',
      type: 'research',
      author: 'Various Authors',
      size: '45.8 MB',
      format: 'PDF',
      rating: 4.6,
      downloads: 673,
      category: 'Research Papers',
      course: 'Computer Science',
      lastUpdated: '2024-09-14',
      description: 'Collection of recent ML research papers and findings'
    },
    {
      id: 5,
      title: 'Chemistry Lab Manual',
      type: 'book',
      author: 'Dr. Sarah Chemistry',
      size: '8.7 MB',
      format: 'PDF',
      rating: 4.5,
      downloads: 445,
      category: 'Books',
      course: 'Chemistry',
      lastUpdated: '2024-09-11',
      description: 'Complete laboratory procedures and safety guidelines'
    },
    {
      id: 6,
      title: 'Programming Tutorial Videos',
      type: 'video',
      author: 'CodeAcademy',
      size: '1.8 GB',
      format: 'MP4',
      rating: 4.8,
      downloads: 1887,
      category: 'Videos',
      course: 'Computer Science',
      lastUpdated: '2024-09-13',
      description: 'Step-by-step programming tutorials for beginners'
    }
  ];

  const typeIcons = {
    book: BookOpen,
    video: Video,
    notes: FileText,
    research: FileText
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    const newMessage = {
      id: chatMessages.length + 1,
      type: 'user' as 'user',
      content: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setChatMessages([...chatMessages, newMessage]);
    
    // Simulate AI response based on message content
    setTimeout(() => {
      let aiResponse = '';
      const lowerMessage = message.toLowerCase();
      
      if (lowerMessage.includes('calculus') || lowerMessage.includes('math')) {
        aiResponse = 'I found some great calculus resources for you! Check out "Advanced Calculus Textbook" by Dr. James Stewart - it\'s highly rated and comprehensive. Would you like me to find more mathematics resources?';
      } else if (lowerMessage.includes('physics')) {
        aiResponse = 'For physics, I recommend the "Physics Laws Video Series" by Prof. Richard Feynman. It\'s excellent for understanding fundamental concepts. Need any specific physics topics?';
      } else if (lowerMessage.includes('programming') || lowerMessage.includes('code')) {
        aiResponse = 'Perfect! I suggest starting with "Programming Tutorial Videos" and "Data Structures Notes" - they\'re great for learning programming fundamentals. What programming language are you interested in?';
      } else if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest')) {
        aiResponse = 'Based on popular resources, I recommend: 1) Advanced Calculus Textbook (Mathematics), 2) Programming Tutorial Videos (CS), 3) Physics Laws Video Series. What subject interests you most?';
      } else {
        aiResponse = `I understand you're looking for help with "${message}". Let me search through our library for relevant resources. Here are some suggestions based on your query.`;
      }
      
      const aiMsg = {
        id: chatMessages.length + 2,
        type: 'ai' as 'ai',
        content: aiResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, aiMsg]);
    }, 1000);
    
    setMessage('');
  };

  const quickPrompts = [
    'Find me notes on Calculus',
    'Suggest books for Machine Learning',
    'Summarize this topic',
    'Find practice problems'
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || resource.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const sortedResources = [...filteredResources].sort((a, b) => {
    switch (sortBy) {
      case 'popularity':
        return b.downloads - a.downloads;
      case 'rating':
        return b.rating - a.rating;
      case 'author':
        return a.author.localeCompare(b.author);
      default: // date
        return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
    }
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Library</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            <Input
              placeholder="Search books, notes, research papers, videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-80"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Books">Books</SelectItem>
            <SelectItem value="Notes">Notes</SelectItem>
            <SelectItem value="Videos">Recorded Lectures</SelectItem>
            <SelectItem value="Research Papers">Research Papers</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Date</SelectItem>
            <SelectItem value="popularity">Popularity</SelectItem>
            <SelectItem value="rating">Rating</SelectItem>
            <SelectItem value="author">Author</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resources List */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 gap-4">
            {sortedResources.map((resource) => {
              const IconComponent = typeIcons[resource.type] || FileText;
              return (
                <Card key={resource.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{resource.title}</h3>
                            <p className="text-muted-foreground">{resource.author}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{resource.rating}</span>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3">{resource.description}</p>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <Badge variant="outline">{resource.category}</Badge>
                          <span>{resource.format}</span>
                          <span>{resource.size}</span>
                          <span>{resource.downloads} downloads</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Bookmark className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* AI Study Assistant */}
        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-blue-600" />
                AI Study Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Quick Prompts */}
              <div className="space-y-2">
                <p className="text-sm font-medium">Quick Actions:</p>
                <div className="grid grid-cols-1 gap-2">
                  {quickPrompts.map((prompt, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="justify-start text-left h-auto p-2"
                      onClick={() => setMessage(prompt)}
                    >
                      {prompt}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Chat Messages */}
              <div className="bg-gray-50 rounded-lg p-3 h-64 overflow-y-auto space-y-3">
                {chatMessages.map((msg) => (
                  <div key={msg.id} className={`flex gap-2 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex items-start gap-2 max-w-[85%] ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className={`text-xs ${msg.type === 'ai' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100'}`}>
                          {msg.type === 'ai' ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`rounded-lg p-2 text-xs ${
                        msg.type === 'ai' ? 'bg-white border' : 'bg-blue-600 text-white'
                      }`}>
                        <p>{msg.content}</p>
                        <p className={`text-xs mt-1 ${
                          msg.type === 'ai' ? 'text-muted-foreground' : 'text-blue-100'
                        }`}>
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex gap-2">
                <Input
                  placeholder="Ask AI for study help..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} size="sm">
                  <Send className="h-4 w-4" />
                </Button>
              </div>

              {/* AI Features */}
              <div className="space-y-2">
                <p className="text-sm font-medium">AI Features:</p>
                <div className="grid grid-cols-1 gap-2">
                  <Button variant="ghost" size="sm" className="justify-start">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Smart Search
                  </Button>
                  <Button variant="ghost" size="sm" className="justify-start">
                    <Star className="h-4 w-4 mr-2" />
                    Personalized Recommendations
                  </Button>
                  <Button variant="ghost" size="sm" className="justify-start">
                    <Clock className="h-4 w-4 mr-2" />
                    Recently Viewed
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}