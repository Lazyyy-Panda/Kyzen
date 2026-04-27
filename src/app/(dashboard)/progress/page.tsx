"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { TrendingUp, Target, Activity, Zap, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const weightData = [
  { date: 'Apr 21', weight: 74.5 },
  { date: 'Apr 22', weight: 74.2 },
  { date: 'Apr 23', weight: 74.0 },
  { date: 'Apr 24', weight: 73.8 },
  { date: 'Apr 25', weight: 73.9 },
  { date: 'Apr 26', weight: 73.6 },
  { date: 'Apr 27', weight: 73.4 },
];

const habitData = [
  { subject: 'Nutrition', A: 85, fullMark: 100 },
  { subject: 'Hydration', A: 90, fullMark: 100 },
  { subject: 'Sleep', A: 70, fullMark: 100 },
  { subject: 'Steps', A: 65, fullMark: 100 },
  { subject: 'Consistency', A: 80, fullMark: 100 },
];

const calorieData = [
  { day: 'Mon', calories: 2100 },
  { day: 'Tue', calories: 1950 },
  { day: 'Wed', calories: 2300 },
  { day: 'Thu', calories: 1800 },
  { day: 'Fri', calories: 2050 },
  { day: 'Sat', calories: 2500 },
  { day: 'Sun', calories: 2100 },
];

export default function ProgressPage() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Progress Tracking</h1>
          <p className="text-muted-foreground text-lg mt-1">Visualize your journey toward a healthier you.</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-primary/10 text-primary border-primary/20 px-3 py-1">Week View</Badge>
          <Badge variant="outline">Month View</Badge>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weight Trend */}
        <Card className="lg:col-span-2 glass-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Weight Progression</CardTitle>
              <CardDescription>Consistently trending downward</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">-1.1kg</div>
              <div className="text-xs text-muted-foreground">This week</div>
            </div>
          </CardHeader>
          <CardContent className="h-[300px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#006d37" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: '#006d37', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8, fill: '#006d37' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Habit Radar */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Wellness Radar</CardTitle>
            <CardDescription>Holistic health balance</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={habitData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#6b7280' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} hide />
                <Radar
                  name="Wellness"
                  dataKey="A"
                  stroke="#006d37"
                  fill="#006d37"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Calorie Intake Bar Chart */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Calorie Intake</CardTitle>
            <CardDescription>Daily energy consumption</CardDescription>
          </CardHeader>
          <CardContent className="h-[250px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={calorieData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                <YAxis hide />
                <Tooltip cursor={{ fill: 'rgba(0, 109, 55, 0.05)' }} />
                <Bar dataKey="calories" radius={[6, 6, 0, 0]}>
                  {calorieData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.calories > 2200 ? '#9f402d' : '#006d37'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Actionable Insights */}
        <div className="space-y-6">
          <Card className="glass-card bg-secondary/5 border-secondary/20">
            <CardContent className="p-6 flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-secondary">Consistency Peak</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  You've logged 7 days in a row! Your metabolic accuracy has improved by 14% this week.
                </p>
              </div>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="glass-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary" /> Goal Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">68%</div>
                <div className="text-xs text-muted-foreground mt-1">To weight goal (70kg)</div>
                <div className="w-full h-1.5 bg-muted rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '68%' }} />
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Zap className="text-yellow-500 w-4 h-4" /> Energy Levels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Stable</div>
                <div className="text-xs text-muted-foreground mt-1">Based on sleep & nutrition</div>
                <div className="flex gap-1 mt-3">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className={`h-1.5 flex-1 rounded-full ${i < 5 ? 'bg-yellow-500' : 'bg-muted'}`} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
