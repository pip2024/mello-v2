import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Badge } from '@/app/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/app/components/ui/accordion';
import { Brain, Heart, Lightbulb, Users, Clock, BookOpen } from 'lucide-react';

export function MentalHealthTips() {
  const [activeCategory, setActiveCategory] = useState('stress');

  const categories = [
    { id: 'stress', label: 'Stress Management', icon: Brain },
    { id: 'anxiety', label: 'Anxiety', icon: Heart },
    { id: 'workplace', label: 'Workplace Wellness', icon: Users },
    { id: 'lifestyle', label: 'Lifestyle', icon: Lightbulb },
    { id: 'emergency', label: 'Crisis Support', icon: Clock },
  ];

  const stressTips = [
    {
      title: 'Practice Deep Breathing',
      description: 'Simple breathing exercises can reduce stress in minutes',
      content: 'Try the 4-7-8 technique: Breathe in for 4 seconds, hold for 7 seconds, and exhale for 8 seconds. Repeat 4 times. This activates your parasympathetic nervous system, promoting relaxation.',
      duration: '5 min',
      difficulty: 'Easy',
    },
    {
      title: 'Progressive Muscle Relaxation',
      description: 'Release physical tension throughout your body',
      content: 'Starting from your toes, tense each muscle group for 5 seconds, then release. Work your way up through your legs, torso, arms, and face. This helps you become aware of tension and consciously release it.',
      duration: '15 min',
      difficulty: 'Easy',
    },
    {
      title: 'Time Management Techniques',
      description: 'Reduce overwhelm by organizing your tasks',
      content: 'Use the Eisenhower Matrix to prioritize tasks: Important & Urgent (do first), Important & Not Urgent (schedule), Not Important & Urgent (delegate), Not Important & Not Urgent (eliminate). Break large tasks into smaller, manageable steps.',
      duration: '10 min',
      difficulty: 'Medium',
    },
    {
      title: 'Mindful Walking',
      description: 'Combine movement with mindfulness',
      content: 'Take a 10-minute walk focusing on your senses. Notice what you see, hear, smell, and feel. Pay attention to each step. This combines the stress-reducing benefits of exercise with mindfulness practice.',
      duration: '10 min',
      difficulty: 'Easy',
    },
  ];

  const anxietyTips = [
    {
      title: 'Grounding Technique: 5-4-3-2-1',
      description: 'Bring yourself back to the present moment',
      content: 'Identify 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste. This sensory exercise helps ground you during anxious moments.',
      duration: '3 min',
      difficulty: 'Easy',
    },
    {
      title: 'Challenge Anxious Thoughts',
      description: 'Reframe negative thinking patterns',
      content: 'When anxious thoughts arise, ask yourself: Is this thought based on facts? What evidence supports or contradicts it? What would I tell a friend in this situation? Write down alternative, more balanced perspectives.',
      duration: '10 min',
      difficulty: 'Medium',
    },
    {
      title: 'Create a Worry Period',
      description: 'Contain anxiety to specific times',
      content: 'Set aside 15 minutes daily as your "worry time." When anxious thoughts appear outside this time, write them down and save them for your worry period. This prevents anxiety from dominating your entire day.',
      duration: '15 min',
      difficulty: 'Medium',
    },
    {
      title: 'Body Scan Meditation',
      description: 'Release tension and calm your mind',
      content: 'Lie down comfortably. Starting at your toes, bring awareness to each body part, noticing sensations without judgment. Move slowly up through your entire body. This helps identify where you hold anxiety physically.',
      duration: '20 min',
      difficulty: 'Easy',
    },
  ];

  const workplaceTips = [
    {
      title: 'Set Healthy Boundaries',
      description: 'Protect your mental health at work',
      content: 'Learn to say no to unreasonable requests. Establish clear work hours and stick to them. Communicate your boundaries respectfully but firmly. Remember: setting boundaries is not selfish, it\'s necessary for sustainability.',
      duration: '5 min',
      difficulty: 'Medium',
    },
    {
      title: 'Take Regular Breaks',
      description: 'Prevent burnout with strategic pauses',
      content: 'Follow the 52-17 rule: Work for 52 minutes, then take a 17-minute break. During breaks, step away from your desk, stretch, or take a short walk. Regular breaks improve focus and productivity.',
      duration: '17 min',
      difficulty: 'Easy',
    },
    {
      title: 'Create a Positive Work Environment',
      description: 'Optimize your workspace for wellbeing',
      content: 'Add plants to your workspace, ensure good lighting, maintain an organized desk, and personalize with meaningful items. A pleasant environment can significantly impact mood and stress levels.',
      duration: '30 min',
      difficulty: 'Easy',
    },
    {
      title: 'Practice Workplace Gratitude',
      description: 'Shift focus to positive aspects',
      content: 'At the end of each day, write down three work-related things you\'re grateful for. This could be a helpful colleague, a completed task, or a moment of learning. Gratitude rewires your brain for positivity.',
      duration: '5 min',
      difficulty: 'Easy',
    },
  ];

  const lifestyleTips = [
    {
      title: 'Establish a Sleep Routine',
      description: 'Improve sleep quality for better mental health',
      content: 'Go to bed and wake up at the same time daily. Create a relaxing bedtime routine: dim lights 1 hour before bed, avoid screens, try reading or gentle stretching. Quality sleep is foundational to mental wellbeing.',
      duration: '30 min',
      difficulty: 'Medium',
    },
    {
      title: 'Nutrition for Mental Health',
      description: 'Foods that support your mood',
      content: 'Eat regular, balanced meals with plenty of omega-3 fatty acids (fish, walnuts), complex carbs (whole grains), and foods rich in B vitamins. Limit caffeine and alcohol. Stay hydrated throughout the day.',
      duration: 'Daily',
      difficulty: 'Medium',
    },
    {
      title: 'Regular Physical Exercise',
      description: 'Move your body to improve your mind',
      content: 'Aim for 30 minutes of moderate exercise most days. This could be walking, yoga, swimming, or dancing. Exercise releases endorphins, reduces stress hormones, and improves overall mood.',
      duration: '30 min',
      difficulty: 'Medium',
    },
    {
      title: 'Build Social Connections',
      description: 'Nurture relationships for support',
      content: 'Schedule regular time with friends and family. Join clubs or groups aligned with your interests. Even brief social interactions can boost mood. Don\'t isolate when you\'re struggling—reach out.',
      duration: 'Varies',
      difficulty: 'Easy',
    },
  ];

  const emergencyResources = [
    {
      title: 'Crisis Hotlines',
      description: 'Immediate support when you need it',
      content: 'National Suicide Prevention Lifeline: 988 or 1-800-273-8255 (available 24/7)\nCrisis Text Line: Text HOME to 741741\nSAMHSA National Helpline: 1-800-662-4357\nThese services are free, confidential, and available 24/7.',
      duration: 'Immediate',
      difficulty: 'N/A',
    },
    {
      title: 'When to Seek Professional Help',
      description: 'Signs you should reach out to a mental health professional',
      content: 'Consider professional help if you experience: persistent sadness or anxiety, difficulty functioning in daily life, thoughts of self-harm, substance abuse issues, or if symptoms last more than 2 weeks. Early intervention is key.',
      duration: 'N/A',
      difficulty: 'N/A',
    },
    {
      title: 'Creating a Safety Plan',
      description: 'Prepare for mental health crises',
      content: 'Identify your warning signs, list coping strategies, people you can reach out to, professionals to contact, and ways to make your environment safe. Keep this plan accessible. Share it with a trusted person.',
      duration: '20 min',
      difficulty: 'Medium',
    },
  ];

  const getTipsForCategory = (category: string) => {
    switch (category) {
      case 'stress': return stressTips;
      case 'anxiety': return anxietyTips;
      case 'workplace': return workplaceTips;
      case 'lifestyle': return lifestyleTips;
      case 'emergency': return emergencyResources;
      default: return stressTips;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Mental Health Tips & Guidance</h1>
        <p className="text-gray-600">Professional resources to support your mental wellbeing</p>
      </div>

      {/* Introduction Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <BookOpen className="w-8 h-8 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg mb-2">Welcome to Your Mental Health Resource Center</h3>
              <p className="text-gray-700">
                Mental health is just as important as physical health. These evidence-based tips and techniques 
                are designed to help you manage stress, anxiety, and improve overall wellbeing. Remember, seeking 
                help is a sign of strength, not weakness. If you're struggling, please reach out to a mental health professional.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tips Categories */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="grid w-full grid-cols-5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <TabsTrigger key={cat.id} value={cat.id} className="gap-2">
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{cat.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat.id} value={cat.id} className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {React.createElement(cat.icon, { className: 'w-6 h-6' })}
                  {cat.label}
                </CardTitle>
                <CardDescription>
                  {cat.id === 'stress' && 'Techniques to manage and reduce workplace stress'}
                  {cat.id === 'anxiety' && 'Strategies to cope with anxiety and worry'}
                  {cat.id === 'workplace' && 'Tips for maintaining mental health at work'}
                  {cat.id === 'lifestyle' && 'Lifestyle changes that support mental wellbeing'}
                  {cat.id === 'emergency' && 'Resources for crisis situations and professional help'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {getTipsForCategory(cat.id).map((tip, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger>
                        <div className="flex items-center justify-between w-full pr-4">
                          <span className="text-left font-medium">{tip.title}</span>
                          <div className="flex gap-2">
                            {tip.duration !== 'N/A' && (
                              <Badge variant="outline" className="ml-2">
                                {tip.duration}
                              </Badge>
                            )}
                            {tip.difficulty !== 'N/A' && (
                              <Badge 
                                variant="outline"
                                className={
                                  tip.difficulty === 'Easy' ? 'bg-green-50 text-green-700' :
                                  tip.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
                                  'bg-gray-50 text-gray-700'
                                }
                              >
                                {tip.difficulty}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="pt-2 space-y-3">
                          <p className="text-gray-600 italic">{tip.description}</p>
                          <p className="text-gray-700 leading-relaxed">{tip.content}</p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Disclaimer */}
      <Card className="bg-gray-50 border-gray-200">
        <CardContent className="pt-6">
          <p className="text-sm text-gray-600">
            <strong>Disclaimer:</strong> These tips are for informational purposes and are not a substitute for 
            professional medical advice, diagnosis, or treatment. If you're experiencing a mental health crisis, 
            please contact emergency services or a crisis hotline immediately. Always consult with a qualified 
            healthcare provider about your specific situation.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
