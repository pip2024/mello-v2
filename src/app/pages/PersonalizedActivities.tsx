import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Progress } from '@/app/components/ui/progress';
import { Checkbox } from '@/app/components/ui/checkbox';
import { 
  Brain, 
  Heart, 
  Zap, 
  Moon, 
  Smile, 
  Coffee, 
  Wind, 
  Music, 
  Book, 
  Users, 
  CheckCircle2,
  Clock,
  Target,
  TrendingUp
} from 'lucide-react';

interface Activity {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  icon: any;
  impact: string;
  completed: boolean;
}

export function PersonalizedActivities() {
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: '1',
      title: '5-Minute Morning Meditation',
      description: 'Start your day with mindful breathing and positive intentions',
      category: 'Mindfulness',
      duration: '5 min',
      difficulty: 'Easy',
      icon: Brain,
      impact: 'Reduces stress, improves focus',
      completed: true,
    },
    {
      id: '2',
      title: 'Gratitude Journaling',
      description: 'Write down three things you\'re grateful for today',
      category: 'Reflection',
      duration: '10 min',
      difficulty: 'Easy',
      icon: Book,
      impact: 'Improves mood, increases positivity',
      completed: true,
    },
    {
      id: '3',
      title: 'Desk Stretching Routine',
      description: 'Simple stretches to release tension from sitting',
      category: 'Physical',
      duration: '8 min',
      difficulty: 'Easy',
      icon: Zap,
      impact: 'Reduces physical tension, boosts energy',
      completed: false,
    },
    {
      id: '4',
      title: 'Mindful Lunch Break',
      description: 'Eat slowly without distractions, savoring each bite',
      category: 'Mindfulness',
      duration: '30 min',
      difficulty: 'Easy',
      icon: Coffee,
      impact: 'Improves digestion, reduces stress',
      completed: false,
    },
    {
      id: '5',
      title: 'Afternoon Walk',
      description: 'Take a 15-minute walk outside to refresh your mind',
      category: 'Physical',
      duration: '15 min',
      difficulty: 'Easy',
      icon: Heart,
      impact: 'Boosts mood, increases energy',
      completed: false,
    },
    {
      id: '6',
      title: 'Deep Breathing Exercise',
      description: 'Practice the 4-7-8 breathing technique',
      category: 'Mindfulness',
      duration: '5 min',
      difficulty: 'Easy',
      icon: Wind,
      impact: 'Calms nervous system, reduces anxiety',
      completed: false,
    },
    {
      id: '7',
      title: 'Evening Wind-Down',
      description: 'Listen to calming music or nature sounds',
      category: 'Relaxation',
      duration: '20 min',
      difficulty: 'Easy',
      icon: Music,
      impact: 'Prepares body for sleep, reduces stress',
      completed: false,
    },
    {
      id: '8',
      title: 'Sleep Hygiene Routine',
      description: 'Follow a consistent bedtime routine for better rest',
      category: 'Sleep',
      duration: '45 min',
      difficulty: 'Medium',
      icon: Moon,
      impact: 'Improves sleep quality, enhances recovery',
      completed: false,
    },
    {
      id: '9',
      title: 'Connect with a Friend',
      description: 'Reach out to someone for a meaningful conversation',
      category: 'Social',
      duration: '30 min',
      difficulty: 'Easy',
      icon: Users,
      impact: 'Reduces loneliness, boosts happiness',
      completed: false,
    },
    {
      id: '10',
      title: 'Positive Affirmations',
      description: 'Read and reflect on positive affirmations',
      category: 'Reflection',
      duration: '5 min',
      difficulty: 'Easy',
      icon: Smile,
      impact: 'Builds confidence, improves self-esteem',
      completed: false,
    },
  ]);

  const toggleActivity = (id: string) => {
    setActivities(activities.map(activity => 
      activity.id === id ? { ...activity, completed: !activity.completed } : activity
    ));
  };

  const completedCount = activities.filter(a => a.completed).length;
  const completionPercentage = (completedCount / activities.length) * 100;

  const categories = ['All', 'Mindfulness', 'Physical', 'Reflection', 'Relaxation', 'Sleep', 'Social'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredActivities = selectedCategory === 'All' 
    ? activities 
    : activities.filter(a => a.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Personalized Activities</h1>
        <p className="text-gray-600">Daily activities tailored to your mental health needs</p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Progress</CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedCount}/{activities.length}</div>
            <Progress value={completionPercentage} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {Math.round(completionPercentage)}% complete
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Streak</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7 days</div>
            <p className="text-xs text-muted-foreground mt-2">
              Keep going! You're on a roll 🔥
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Invested</CardTitle>
            <Clock className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.5 hrs</div>
            <p className="text-xs text-muted-foreground mt-2">
              This week in self-care activities
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Category Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Filter by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Activities List */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Activities</CardTitle>
          <CardDescription>
            Complete these personalized activities based on your mental health indicators
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div
                  key={activity.id}
                  className={`p-4 border rounded-lg transition-all ${
                    activity.completed 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-white hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={activity.completed}
                      onCheckedChange={() => toggleActivity(activity.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 flex-1">
                          <div className={`p-2 rounded-lg ${
                            activity.completed ? 'bg-green-100' : 'bg-blue-50'
                          }`}>
                            <Icon className={`w-5 h-5 ${
                              activity.completed ? 'text-green-600' : 'text-blue-600'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-semibold mb-1 ${
                              activity.completed ? 'line-through text-gray-500' : ''
                            }`}>
                              {activity.title}
                            </h4>
                            <p className="text-sm text-gray-600 mb-2">
                              {activity.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-2">
                              <Badge variant="outline" className="text-xs">
                                {activity.category}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                {activity.duration}
                              </Badge>
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${
                                  activity.difficulty === 'Easy' ? 'bg-green-50 text-green-700' :
                                  activity.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
                                  'bg-red-50 text-red-700'
                                }`}
                              >
                                {activity.difficulty}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-500 flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" />
                              {activity.impact}
                            </p>
                          </div>
                        </div>
                        {activity.completed && (
                          <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Motivational Card */}
      {completionPercentage >= 50 && (
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white rounded-full">
                <Smile className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Great Work Today!</h3>
                <p className="text-gray-700">
                  You've completed more than half of your activities. Keep up the excellent work on your mental health journey!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
