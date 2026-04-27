"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Activity, 
  Droplets, 
  Moon, 
  Footprints, 
  Flame, 
  Trophy,
  AlertCircle,
  TrendingUp,
  Info
} from 'lucide-react';

const habitBreakdown = [
  { 
    name: 'Metabolic Consistency', 
    score: 85, 
    icon: Flame, 
    color: 'text-orange-500', 
    bg: 'bg-orange-500/10',
    desc: 'Based on regular meal intervals and calorie stability.'
  },
  { 
    name: 'Hydration Level', 
    score: 92, 
    icon: Droplets, 
    color: 'text-blue-500', 
    bg: 'bg-blue-500/10',
    desc: 'Averaging 2.8L per day. Optimal for cognitive function.'
  },
  { 
    name: 'Sleep Quality', 
    score: 68, 
    icon: Moon, 
    color: 'text-indigo-500', 
    bg: 'bg-indigo-500/10',
    desc: 'Average 6.5 hours. Deep sleep cycles are slightly below target.'
  },
  { 
    name: 'Movement Activity', 
    score: 75, 
    icon: Footprints, 
    color: 'text-green-500', 
    bg: 'bg-green-500/10',
    desc: 'Average 8,500 steps. Target is 10,000 for peak vitality.'
  },
];

export default function HabitScoringPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Habit Scoring</h1>
          <p className="text-muted-foreground text-lg mt-1">Your holistic wellness integrity score.</p>
        </div>
        <div className="text-center bg-primary/5 border border-primary/10 rounded-2xl p-4 min-w-[120px]">
          <div className="text-sm font-bold uppercase tracking-widest text-primary mb-1">Total Score</div>
          <div className="text-4xl font-black text-primary">82</div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="glass-card md:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="text-yellow-500 w-6 h-6" /> Daily Integrity
            </CardTitle>
            <CardDescription>How well you're adhering to your mission goals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 pt-4">
            {habitBreakdown.map((habit, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl ${habit.bg} flex items-center justify-center ${habit.color}`}>
                      <habit.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold">{habit.name}</div>
                      <div className="text-xs text-muted-foreground">{habit.desc}</div>
                    </div>
                  </div>
                  <div className="font-bold text-lg">{habit.score}%</div>
                </div>
                <Progress value={habit.score} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card className="glass-card bg-primary text-white overflow-hidden relative">
            <CardHeader>
              <CardTitle>AI Performance Insight</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg italic opacity-90 leading-relaxed">
                "Your hydration and metabolic consistency are excellent, but your sleep quality is dragging down your overall score. Improving sleep by 30 mins could boost your movement energy by 15%."
              </p>
              <Button variant="secondary" className="w-full h-12 gap-2">
                <TrendingUp className="w-4 h-4" /> View Sleep Recommendations
              </Button>
            </CardContent>
            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="text-secondary w-5 h-5" /> Focus Required
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-muted/50 border border-border">
                <h4 className="font-bold text-sm">Sleep Inertia</h4>
                <p className="text-xs text-muted-foreground mt-1">You've been waking up later than your target time 3 days this week.</p>
              </div>
              <div className="p-4 rounded-xl bg-muted/50 border border-border">
                <h4 className="font-bold text-sm">Step Deficit</h4>
                <p className="text-xs text-muted-foreground mt-1">You're 1,500 steps behind your average today.</p>
              </div>
              <Button variant="outline" className="w-full flex gap-2">
                <Info className="w-4 h-4" /> Learn about scoring
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
