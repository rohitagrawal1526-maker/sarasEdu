import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Gamepad2,
  Brain,
  Calculator,
  Globe,
  Atom,
  BookOpen,
  Trophy,
  Star,
  Play,
  Clock,
  Users,
  Zap,
  Target,
  Award,
  Search,
  Filter
} from 'lucide-react';

export function GamesHub() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const gameCategories = [
    { id: 'all', name: 'All Games', icon: Gamepad2 },
    { id: 'math', name: 'Mathematics', icon: Calculator },
    { id: 'science', name: 'Science', icon: Atom },
    { id: 'geography', name: 'Geography', icon: Globe },
    { id: 'language', name: 'Language', icon: BookOpen },
    { id: 'logic', name: 'Logic & Puzzles', icon: Brain }
  ];

  const educationalGames = [
    {
      id: 1,
      title: 'Math Quest Adventure',
      description: 'Solve mathematical problems to progress through exciting levels and unlock new worlds.',
      category: 'math',
      difficulty: 'medium',
      duration: '15-30 min',
      players: 'Single Player',
      rating: 4.8,
      completedBy: 1250,
      image: '🧮',
      badges: ['Popular', 'Educational'],
      progress: 75,
      lastPlayed: '2 days ago'
    },
    {
      id: 2,
      title: 'Chemistry Lab Simulator',
      description: 'Conduct virtual chemistry experiments in a safe, interactive laboratory environment.',
      category: 'science',
      difficulty: 'hard',
      duration: '30-45 min',
      players: 'Single Player',
      rating: 4.6,
      completedBy: 890,
      image: '⚗️',
      badges: ['Simulation', 'Advanced'],
      progress: 45,
      lastPlayed: '1 week ago'
    },
    {
      id: 3,
      title: 'World Explorer',
      description: 'Travel around the globe and learn about different countries, cultures, and landmarks.',
      category: 'geography',
      difficulty: 'easy',
      duration: '10-20 min',
      players: 'Multiplayer',
      rating: 4.9,
      completedBy: 2100,
      image: '🌍',
      badges: ['Multiplayer', 'Cultural'],
      progress: 90,
      lastPlayed: 'Yesterday'
    },
    {
      id: 4,
      title: 'Physics Playground',
      description: 'Experiment with physics concepts through interactive simulations and fun challenges.',
      category: 'science',
      difficulty: 'medium',
      duration: '20-30 min',
      players: 'Single Player',
      rating: 4.7,
      completedBy: 1450,
      image: '⚡',
      badges: ['Interactive', 'Physics'],
      progress: 30,
      lastPlayed: '3 days ago'
    },
    {
      id: 5,
      title: 'Word Wizard',
      description: 'Improve your vocabulary and spelling skills through magical word-based adventures.',
      category: 'language',
      difficulty: 'easy',
      duration: '10-15 min',
      players: 'Single Player',
      rating: 4.5,
      completedBy: 1800,
      image: '📚',
      badges: ['Vocabulary', 'Spelling'],
      progress: 60,
      lastPlayed: 'Today'
    },
    {
      id: 6,
      title: 'Logic Master',
      description: 'Challenge your mind with increasingly complex logic puzzles and brain teasers.',
      category: 'logic',
      difficulty: 'hard',
      duration: '25-40 min',
      players: 'Single Player',
      rating: 4.4,
      completedBy: 680,
      image: '🧩',
      badges: ['Logic', 'Challenging'],
      progress: 20,
      lastPlayed: '5 days ago'
    },
    {
      id: 7,
      title: 'Fraction Fractions',
      description: 'Master fractions through interactive games and visual representations.',
      category: 'math',
      difficulty: 'medium',
      duration: '15-25 min',
      players: 'Single Player',
      rating: 4.6,
      completedBy: 1100,
      image: '🔢',
      badges: ['Fractions', 'Visual'],
      progress: 85,
      lastPlayed: '4 days ago'
    },
    {
      id: 8,
      title: 'Biology Safari',
      description: 'Explore the animal kingdom and learn about different species and ecosystems.',
      category: 'science',
      difficulty: 'easy',
      duration: '20-30 min',
      players: 'Single Player',
      rating: 4.8,
      completedBy: 1600,
      image: '🦁',
      badges: ['Biology', 'Animals'],
      progress: 55,
      lastPlayed: '6 days ago'
    }
  ];

  const playerStats = {
    totalGamesPlayed: 42,
    totalHoursPlayed: 78,
    averageScore: 87,
    currentStreak: 12,
    achievements: 28,
    rank: 156,
    favoriteCategory: 'Mathematics'
  };

  const recentAchievements = [
    { id: 1, title: 'Math Master', description: 'Completed 50 math problems', icon: '🏆', earned: '2 days ago' },
    { id: 2, title: 'Speed Demon', description: 'Solved 10 puzzles in under 5 minutes', icon: '⚡', earned: '1 week ago' },
    { id: 3, title: 'Science Enthusiast', description: 'Played all science games', icon: '🔬', earned: '2 weeks ago' }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredGames = educationalGames.filter(game => {
    const matchesCategory = selectedCategory === 'all' || game.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || game.difficulty === selectedDifficulty;
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         game.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Games Hub</h2>
          <p className="text-muted-foreground">
            Learn while having fun with our educational games collection
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-semibold">Level 23</p>
            <p className="text-sm text-muted-foreground">2,450 XP</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
            <Trophy className="h-6 w-6 text-yellow-600" />
          </div>
        </div>
      </div>

      {/* Player Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Gamepad2 className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{playerStats.totalGamesPlayed}</p>
            <p className="text-xs text-muted-foreground">Games Played</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{playerStats.totalHoursPlayed}h</p>
            <p className="text-xs text-muted-foreground">Hours Played</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Target className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{playerStats.averageScore}%</p>
            <p className="text-xs text-muted-foreground">Avg Score</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Zap className="h-6 w-6 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{playerStats.currentStreak}</p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Award className="h-6 w-6 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{playerStats.achievements}</p>
            <p className="text-xs text-muted-foreground">Achievements</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="h-6 w-6 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">#{playerStats.rank}</p>
            <p className="text-xs text-muted-foreground">Rank</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Star className="h-6 w-6 text-pink-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">Math</p>
            <p className="text-xs text-muted-foreground">Favorite</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Recent Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentAchievements.map((achievement) => (
              <div key={achievement.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <p className="font-medium">{achievement.title}</p>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  <p className="text-xs text-muted-foreground">{achievement.earned}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex-1 min-w-64">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            {gameCategories.map(category => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Levels" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="easy">Easy</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="hard">Hard</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {gameCategories.map((category) => (
          <Card 
            key={category.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedCategory === category.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
            }`}
            onClick={() => setSelectedCategory(category.id)}
          >
            <CardContent className="p-4 text-center">
              <category.icon className={`h-8 w-8 mx-auto mb-2 ${
                selectedCategory === category.id ? 'text-blue-600' : 'text-gray-600'
              }`} />
              <p className={`font-medium ${
                selectedCategory === category.id ? 'text-blue-600' : ''
              }`}>
                {category.name}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.map((game) => (
          <Card key={game.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="relative">
                <div className="h-32 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <span className="text-4xl">{game.image}</span>
                </div>
                <div className="absolute top-2 right-2">
                  <Badge className={getDifficultyColor(game.difficulty)}>
                    {game.difficulty}
                  </Badge>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold">{game.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-yellow-600">
                    <Star className="h-4 w-4 fill-current" />
                    {game.rating}
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {game.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {game.badges.map((badge, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {badge}
                    </Badge>
                  ))}
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {game.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {game.players}
                  </div>
                </div>
                
                {game.progress > 0 && (
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span>Progress</span>
                      <span>{game.progress}%</span>
                    </div>
                    <Progress value={game.progress} className="h-2" />
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">
                    <p>{game.completedBy.toLocaleString()} completed</p>
                    <p>Last played: {game.lastPlayed}</p>
                  </div>
                  <Button size="sm" className="ml-2">
                    <Play className="h-4 w-4 mr-1" />
                    {game.progress > 0 ? 'Continue' : 'Play'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredGames.length === 0 && (
        <div className="text-center py-12">
          <Gamepad2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No games found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
}