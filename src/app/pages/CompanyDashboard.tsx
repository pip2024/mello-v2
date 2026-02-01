import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, TrendingUp, AlertCircle, CheckCircle, Building } from 'lucide-react';
import { useAuth } from '@/app/contexts/AuthContext';

// Mock data
const departmentData = [
  { name: 'Engineering', avgStress: 55, employees: 45, status: 'fair' },
  { name: 'Sales', avgStress: 48, employees: 32, status: 'good' },
  { name: 'Marketing', avgStress: 42, employees: 28, status: 'good' },
  { name: 'Support', avgStress: 62, employees: 38, status: 'needs-attention' },
  { name: 'HR', avgStress: 35, employees: 15, status: 'excellent' },
];

const monthlyTrends = [
  { month: 'Aug', avgStress: 58, participation: 72, avgMood: 68 },
  { month: 'Sep', avgStress: 55, participation: 75, avgMood: 71 },
  { month: 'Oct', avgStress: 53, participation: 78, avgMood: 74 },
  { month: 'Nov', avgStress: 51, participation: 82, avgMood: 77 },
  { month: 'Dec', avgStress: 48, participation: 85, avgMood: 80 },
  { month: 'Jan', avgStress: 45, participation: 88, avgMood: 83 },
];

const wellnessDistribution = [
  { name: 'Excellent', value: 35, color: '#10b981' },
  { name: 'Good', value: 42, color: '#3b82f6' },
  { name: 'Fair', value: 18, color: '#f59e0b' },
  { name: 'Needs Attention', value: 5, color: '#ef4444' },
];

export function CompanyDashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Company Dashboard</h1>
        <p className="text-gray-600">{user?.companyName} - Mental Health Overview</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user?.employeeCount || 158}</div>
            <p className="text-xs text-muted-foreground mt-2">Enrolled in program</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Participation Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">88%</div>
            <Progress value={88} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              6% increase this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Stress Level</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45%</div>
            <Progress value={45} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              13% lower than last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Wellbeing</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">83%</div>
            <Progress value={83} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              <Badge className="bg-green-100 text-green-800">Good</Badge>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Department Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Department Overview</CardTitle>
          <CardDescription>Average stress levels and employee count by department</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avgStress" fill="#3b82f6" name="Avg Stress %" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-3">
            {departmentData.map((dept) => (
              <div key={dept.name} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Building className="w-5 h-5 text-gray-500" />
                  <div>
                    <div className="font-medium">{dept.name}</div>
                    <div className="text-sm text-gray-600">{dept.employees} employees</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-medium">Avg Stress: {dept.avgStress}%</div>
                  </div>
                  {dept.status === 'excellent' && <Badge className="bg-green-100 text-green-800">Excellent</Badge>}
                  {dept.status === 'good' && <Badge className="bg-blue-100 text-blue-800">Good</Badge>}
                  {dept.status === 'fair' && <Badge className="bg-yellow-100 text-yellow-800">Fair</Badge>}
                  {dept.status === 'needs-attention' && <Badge className="bg-red-100 text-red-800">Needs Attention</Badge>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>6-Month Trends</CardTitle>
            <CardDescription>Company-wide stress and mood trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="avgStress" stroke="#ef4444" strokeWidth={2} name="Avg Stress %" />
                <Line type="monotone" dataKey="avgMood" stroke="#10b981" strokeWidth={2} name="Avg Mood %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Wellbeing Distribution</CardTitle>
            <CardDescription>Employee wellbeing status breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={wellnessDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {wellnessDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Insights & Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Insights & Recommendations</CardTitle>
          <CardDescription>Actionable insights to improve employee wellbeing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-yellow-900 mb-1">Support Department Needs Attention</h4>
                  <p className="text-sm text-yellow-800">
                    The Support department shows higher stress levels (62%). Consider implementing stress-reduction workshops or increasing break times.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">Participation Rate Increasing</h4>
                  <p className="text-sm text-green-800">
                    Employee participation has grown by 6% this month. Continue promoting the program's benefits across all departments.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Overall Stress Trending Down</h4>
                  <p className="text-sm text-blue-800">
                    Company-wide stress levels have decreased by 13% over the past month. Your mental health initiatives are working!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
