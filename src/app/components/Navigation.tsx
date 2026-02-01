import { Link, useLocation } from 'react-router-dom';
import { Brain, LogOut, LayoutDashboard, BookOpen, Activity, HeartPulse } from 'lucide-react';
import { useAuth } from '@/app/contexts/AuthContext';
import { Button } from '@/app/components/ui/button';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/app/components/ui/dialog';
import { Progress } from '@/app/components/ui/progress';

const checkInQuestions = [
  "How often did you feel mentally exhausted and drained?",
  "Did you struggle with sleep?",
  "Did you feel less efficient or productive at work?",
  "Did you feel your work emotionally draining?",
  "Do you feel like work consumes your day, not working/relaxing at all?",
  "Do you feel like you're always in a hurry or that there is no time to get everything done?",
  "Do you have to keep your mind on several things at one time?",
  "Did your work have clear objectives?",
  "How often did you feel frustrated?",
  "How often did you feel anxious or stressed at the work assigned to you?",
  "How often did you feel unable to handle your workload?",
  "Did you lose interest or enthusiasm when you work?",
  "Did you feel like your work was meaningless or boring?",
  "Do you feel like you can't do your job as well as you used to?",
  "Do you feel emotionally drained at work?",
  "Did you have enough breaks during the work week?",
  "Do you feel hope for the possibility of advancement or moving through your career?",
  "Do you feel interested when you work on new tasks?",
  "At the end of a day at work, did you feel empty and exhausted?",
  "All in all, how satisfied are you with your current work environment/situation?"
];

export function Navigation() {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [completed, setCompleted] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleNext = () => {
    if (currentQuestion < checkInQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleCancel = () => {
    setCheckInOpen(false);
    setCurrentQuestion(0);
    setAnswers({});
    setCompleted(false);
  };

  const handleAnswer = (value: number) => {
    setAnswers({ ...answers, [currentQuestion]: value });
  };

  const progressPercentage = ((currentQuestion + 1) / checkInQuestions.length) * 100;
  const currentAnswer = answers[currentQuestion];

  // Calculate Mello Score and dimensions
  const calculateScores = () => {
    const answerValues = Object.values(answers);
    const totalScore = answerValues.reduce((sum, val) => sum + val, 0);
    const maxScore = checkInQuestions.length * 5;
    
    // Category mappings (question indices for each dimension)
    const categories = {
      'Emotional Exhaustion': [0, 3, 14, 18], // Questions about exhaustion and draining
      'Mental Health': [8, 9, 10], // Frustration, anxiety, unable to handle
      'Physical Health': [1, 15], // Sleep and breaks
      'Work Demands': [2, 4, 5, 6], // Efficiency, time pressure, multitasking
      'Influence at Work': [7, 16], // Clear objectives, advancement
      'Motivation': [11, 12, 13, 17], // Interest, meaningfulness, enthusiasm
      'Social Connections': [19] // Overall satisfaction
    };

    const categoryScores: Record<string, number> = {};
    
    Object.entries(categories).forEach(([category, questionIndices]) => {
      const categoryAnswers = questionIndices.map(i => answers[i] || 0);
      const categoryTotal = categoryAnswers.reduce((sum, val) => sum + val, 0);
      const categoryMax = questionIndices.length * 5;
      // Invert score - higher answers mean worse burnout, so invert for wellness score
      categoryScores[category] = Math.round(((categoryMax - categoryTotal + questionIndices.length) / categoryMax) * 100);
    });

    const melloScore = Math.round((totalScore / maxScore) * 100);
    const overallWellness = Math.round((100 - melloScore) * 0.65 + 35); // Adjusted calculation
    
    return { melloScore, categoryScores, overallWellness };
  };

  const { melloScore, categoryScores, overallWellness } = completed ? calculateScores() : { melloScore: 0, categoryScores: {}, overallWellness: 0 };

  if (!user) {
    return (
      <nav className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <Brain className="w-8 h-8 text-blue-600" />
                <span className="text-xl font-semibold">Mello</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/signin">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <Brain className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-semibold">Mello</span>
            </Link>
            <div className="flex items-center gap-1">
              <Link to="/dashboard">
                <Button
                  variant={isActive('/dashboard') ? 'default' : 'ghost'}
                  className="gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Button>
              </Link>
              {user.type === 'employee' && (
                <Link to="/activities">
                  <Button
                    variant={isActive('/activities') ? 'default' : 'ghost'}
                    className="gap-2"
                  >
                    <Activity className="w-4 h-4" />
                    My Activities
                  </Button>
                </Link>
              )}
              <Link to="/tips">
                <Button
                  variant={isActive('/tips') ? 'default' : 'ghost'}
                  className="gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  Mental Health Tips
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <div className="font-medium">{user.name}</div>
              <div className="text-gray-500 text-xs">
                {user.type === 'company' ? user.companyName : 'Employee'}
              </div>
            </div>
            <Button 
              variant="default" 
              className="gap-2 bg-blue-600 hover:bg-blue-700"
              onClick={() => setCheckInOpen(true)}
            >
              <HeartPulse className="w-4 h-4" />
              Mello Check-In
            </Button>
            <Button variant="ghost" onClick={signOut} className="gap-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {/* Check-In Modal */}
      <Dialog open={checkInOpen} onOpenChange={setCheckInOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Mello Burnout Check-In</DialogTitle>
          </DialogHeader>
          
          {!completed ? (
            <div className="space-y-6 py-4">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Question {currentQuestion + 1} of {checkInQuestions.length}</span>
                  <span>{Math.round(progressPercentage)}% Complete</span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>

              {/* Question */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">
                  {currentQuestion + 1}. {checkInQuestions[currentQuestion]}
                </h3>
                
                {/* Rating Scale */}
                <div className="space-y-3">
                  <div className="flex justify-between gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        onClick={() => handleAnswer(value)}
                        className={`flex-1 py-4 px-6 rounded-lg border-2 transition-all ${
                          currentAnswer === value
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="text-2xl font-bold">{value}</div>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 px-1">
                    <span>Never</span>
                    <span>Always</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6 py-6">
              {/* Header */}
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HeartPulse className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Your Mello Score</h3>
              </div>

              {/* Overall Scores */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg text-center">
                  <div className="text-sm text-gray-600 mb-1">Total Mello Score</div>
                  <div className="text-3xl font-bold text-blue-600">{melloScore}</div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg text-center">
                  <div className="text-sm text-gray-600 mb-1">Overall Assessment</div>
                  <div className="text-3xl font-bold text-green-600">{overallWellness}%</div>
                </div>
              </div>

              {/* Zone Assessment */}
              <div className="p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
                <div className="text-sm font-semibold text-gray-700 mb-1">Zone: Almost Mello Zone</div>
                <div className="text-xs text-gray-600">
                  You're making good progress toward optimal wellness. Focus on the highlighted areas below.
                </div>
              </div>

              {/* Recommendations */}
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-yellow-900">
                  <strong>Recommendation:</strong> Based on your scores, consider focusing on stress management techniques and improving work-life balance. Visit your dashboard for personalized activities.
                </p>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            {!completed ? (
              <>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
                <div className="flex gap-2">
                  {currentQuestion > 0 && (
                    <Button variant="outline" onClick={handlePrevious}>
                      Previous
                    </Button>
                  )}
                  <Button 
                    onClick={handleNext}
                    disabled={currentAnswer === undefined}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {currentQuestion < checkInQuestions.length - 1 ? 'Next' : 'Finish'}
                  </Button>
                </div>
              </>
            ) : (
              <Button onClick={handleCancel} className="bg-blue-600 hover:bg-blue-700">
                Close
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </nav>
  );
}