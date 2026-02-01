import { Link } from 'react-router-dom';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Brain, Heart, Users, TrendingUp, Shield, Clock } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">
              Supporting Mental Health in the Workplace
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Empower your employees with personalized mental health support, resources, and guidance designed for demanding work environments.
            </p>
            <div className="flex gap-4">
              <Link to="/signup">
                <Button size="lg" className="text-lg px-8">
                  Get Started Free
                </Button>
              </Link>
              <Link to="/signin">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1758874384683-0accd9fb26ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwcGVhY2VmdWwlMjB3b3JrcGxhY2V8ZW58MXx8fHwxNzY5OTY3OTMwfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Peaceful workplace"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose Mello?</h2>
          <p className="text-xl text-gray-600">
            Comprehensive mental health support for modern workplaces
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <Brain className="w-12 h-12 text-blue-600 mb-4" />
              <CardTitle>Personalized Support</CardTitle>
              <CardDescription>
                Get tailored mental health activities and recommendations based on your unique needs and stress levels
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <TrendingUp className="w-12 h-12 text-green-600 mb-4" />
              <CardTitle>Track Your Progress</CardTitle>
              <CardDescription>
                Monitor your mental health indicators and see improvements over time with our intuitive dashboard
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Heart className="w-12 h-12 text-red-600 mb-4" />
              <CardTitle>Expert Guidance</CardTitle>
              <CardDescription>
                Access professional mental health tips, exercises, and strategies designed for workplace stress
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Users className="w-12 h-12 text-purple-600 mb-4" />
              <CardTitle>Company Solutions</CardTitle>
              <CardDescription>
                Organizations can monitor team wellness and provide better support for their employees
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="w-12 h-12 text-indigo-600 mb-4" />
              <CardTitle>Privacy First</CardTitle>
              <CardDescription>
                Your mental health data is private and secure. Companies see aggregate insights, never individual details
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Clock className="w-12 h-12 text-orange-600 mb-4" />
              <CardTitle>24/7 Access</CardTitle>
              <CardDescription>
                Get support whenever you need it with resources available around the clock
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* For Companies Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">For Companies</h2>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                  <span>Monitor team mental health trends without compromising privacy</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                  <span>Reduce burnout and improve employee satisfaction</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                  <span>Demonstrate your commitment to employee wellbeing</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                  <span>Easy to implement and manage across your organization</span>
                </li>
              </ul>
              <div className="mt-8">
                <Link to="/signup?type=company">
                  <Button size="lg" variant="secondary" className="text-lg px-8">
                    Sign Up as Company
                  </Button>
                </Link>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1758520144563-3ecbdbccc5cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwb2ZmaWNlJTIwd2VsbG5lc3N8ZW58MXx8fHwxNzY5OTY3OTMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional team"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* For Employees Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1593810451056-0acc1fad48c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwZXhlcmNpc2UlMjBzdHJlc3MlMjByZWxpZWZ8ZW58MXx8fHwxNzY5OTY3OTMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Stress relief exercise"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">For Employees</h2>
            <ul className="space-y-4 text-lg text-gray-700">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                <span>Understand your mental health with clear, actionable insights</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                <span>Follow personalized activities designed for your stress level</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                <span>Access professional mental health resources anytime</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                <span>Take control of your wellbeing in demanding work environments</span>
              </li>
            </ul>
            <div className="mt-8">
              <Link to="/signup?type=employee">
                <Button size="lg" className="text-lg px-8">
                  Sign Up as Employee
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Support Mental Health?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Join thousands of employees and companies prioritizing mental wellness in the workplace
          </p>
          <Link to="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}