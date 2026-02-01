import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Heart, Brain, Activity, Smile } from 'lucide-react';
import { useAuth } from '@/app/contexts/AuthContext';

// Mock data
const weeklyData = [
  { day: 'Mon', stress: 65, mood: 70, energy: 60 },
  { day: 'Tue', stress: 70, mood: 65, energy: 55 },
  { day: 'Wed', stress: 60, mood: 75, energy: 70 },
  { day: 'Thu', stress: 55, mood: 80, energy: 75 },
  { day: 'Fri', stress: 50, mood: 85, energy: 80 },
  { day: 'Sat', stress: 40, mood: 90, energy: 85 },
  { day: 'Sun', stress: 35, mood: 92, energy: 88 },
];

export function EmployeeDashboard() {
  const { user } = useAuth();
  const [currentStress] = useState(45);
  const [currentMood] = useState(85);
  const [currentEnergy] = useState(78);
  const [sleepQuality] = useState(72);

  const getStatusColor = (value: number) => {
    if (value >= 70) return 'text-green-600';
    if (value >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusBadge = (value: number) => {
    if (value >= 70) return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
    if (value >= 40) return <Badge className="bg-yellow-100 text-yellow-800">Fair</Badge>;
    return <Badge className="bg-red-100 text-red-800">Needs Attention</Badge>;
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600">Here's your mental health overview for today</p>
      </div>

      {/* Key Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stress Level</CardTitle>
            <Brain className={`h-4 w-4 ${getStatusColor(100 - currentStress)}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentStress}%</div>
            <Progress value={currentStress} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingDown className="h-3 w-3 text-green-600" />
              12% lower than last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mood Score</CardTitle>
            <Smile className={`h-4 w-4 ${getStatusColor(currentMood)}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentMood}%</div>
            <Progress value={currentMood} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              8% higher than last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energy Level</CardTitle>
            <Activity className={`h-4 w-4 ${getStatusColor(currentEnergy)}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentEnergy}%</div>
            <Progress value={currentEnergy} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              5% higher than last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sleep Quality</CardTitle>
            <Heart className={`h-4 w-4 ${getStatusColor(sleepQuality)}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sleepQuality}%</div>
            <Progress value={sleepQuality} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              3% higher than last week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Overall Status */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Mental Health Status</CardTitle>
          <CardDescription>Based on your recent activities and indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-2xl font-bold">Good Progress</div>
              <p className="text-sm text-gray-600 mt-1">You're doing well! Keep up the healthy habits.</p>
            </div>
            {getStatusBadge((currentMood + currentEnergy + (100 - currentStress)) / 3)}
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">12</div>
              <div className="text-sm text-gray-600 mt-1">Activities Completed</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">7</div>
              <div className="text-sm text-gray-600 mt-1">Day Streak</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">4.5</div>
              <div className="text-sm text-gray-600 mt-1">Avg Daily Hours Rest</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Mood & Energy Trends</CardTitle>
            <CardDescription>Your mood and energy levels over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="mood" stroke="#3b82f6" strokeWidth={2} name="Mood" />
                <Line type="monotone" dataKey="energy" stroke="#10b981" strokeWidth={2} name="Energy" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Stress Levels</CardTitle>
            <CardDescription>Your stress levels over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="stress" stroke="#ef4444" fill="#fee2e2" name="Stress" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Recommended Actions</CardTitle>
          <CardDescription>Personalized activities to improve your wellbeing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <h4 className="font-semibold mb-2">5-Minute Breathing Exercise</h4>
              <p className="text-sm text-gray-600 mb-3">Reduce stress with guided breathing</p>
              <Button size="sm" className="w-full">Start Activity</Button>
            </div>
            <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <h4 className="font-semibold mb-2">Mindfulness Walk</h4>
              <p className="text-sm text-gray-600 mb-3">Take a 10-minute mindful walk</p>
              <Button size="sm" className="w-full">Start Activity</Button>
            </div>
            <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <h4 className="font-semibold mb-2">Gratitude Journal</h4>
              <p className="text-sm text-gray-600 mb-3">Write down 3 things you're grateful for</p>
              <Button size="sm" className="w-full">Start Activity</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
