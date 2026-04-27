"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { 
  Flame, 
  Dna, 
  Waves, 
  Plus, 
  ArrowRight, 
  ArrowLeftRight,
  Sparkles,
  UtensilsCrossed,
  Activity,
  ChevronRight,
  TrendingUp,
  Clock
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const { user, userData } = useAuth();

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out pb-12">
      {/* Premium Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase mb-1">
            <Activity className="w-4 h-4" />
            Performance Overview
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground">Mission Control</h1>
          <p className="text-muted-foreground text-xl font-medium max-w-2xl">
            Welcome back, <span className="text-primary">{user?.displayName || 'Wellness Explorer'}</span>. Your metabolic health is looking stable today.
          </p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <Button className="kyzen-button-primary flex-1 md:flex-none gap-2 shadow-xl shadow-primary/20">
            <Plus className="w-5 h-5" /> Log Meal
          </Button>
          <Button variant="outline" className="kyzen-button-secondary flex-1 md:flex-none gap-2 kyzen-glass">
            <Sparkles className="w-5 h-5" /> AI Scan
          </Button>
        </div>
      </header>

      {/* High Fidelity Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Daily Energy', val: '1,240 / 2,100', sub: 'kcal consumed', progress: 60, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50' },
          { title: 'Protein Status', val: '85g / 150g', sub: 'muscle fuel', progress: 56, icon: Dna, color: 'text-primary', bg: 'bg-primary/5' },
          { title: 'Hydration', val: '1.5 / 3.0', sub: 'liters logged', progress: 50, icon: Waves, color: 'text-blue-500', bg: 'bg-blue-50' },
          { title: 'Habit Score', val: '82 / 100', sub: 'daily consistency', progress: 82, icon: TrendingUp, color: 'text-secondary', bg: 'bg-secondary/5' },
        ].map((stat, i) => (
          <div key={i} className="kyzen-card p-6 group hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-3 rounded-2xl", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <div className="text-xs font-bold text-muted-foreground bg-muted/30 px-2 py-1 rounded-full">
                +4% vs Yesterday
              </div>
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{stat.title}</h3>
              <div className="text-2xl font-black text-foreground">{stat.val}</div>
              <p className="text-xs text-muted-foreground font-medium">{stat.sub}</p>
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                <span>Progress</span>
                <span>{stat.progress}%</span>
              </div>
              <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
                <div 
                  className={cn("h-full transition-all duration-1000 ease-out", stat.bg.replace('bg-', 'bg-').replace('/5', ''))}
                  style={{ width: `${stat.progress}%`, backgroundColor: 'currentColor' }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-10">
          {/* AI Insights Card - Premium Style */}
          <div className="kyzen-card overflow-hidden border-none relative">
            <div className="absolute top-0 right-0 w-64 h-64 wellness-gradient-soft rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
            <div className="relative p-1">
              <div className="bg-primary/5 p-6 border-b border-primary/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">Kyzen Intelligence</h3>
                    <p className="text-xs text-muted-foreground font-medium">Real-time metabolic optimization</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-primary font-bold gap-1 hover:bg-primary/10">
                  Insights Engine <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <CardContent className="p-8">
                <p className="text-xl text-foreground/80 leading-relaxed font-medium italic">
                  "Your lunch was high in glycemic load. To prevent an energy crash, I recommend a <span className="text-primary font-bold">fiber-rich snack</span> like apple slices with almond butter. This will stabilize your insulin levels for your 4 PM meeting."
                </p>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="kyzen-glass rounded-2xl p-6 border-border/50 hover:border-primary/30 transition-all cursor-pointer group">
                    <div className="flex items-center gap-3 mb-3">
                      <ArrowLeftRight className="w-5 h-5 text-secondary" />
                      <h4 className="font-bold text-sm uppercase tracking-tight">Metabolic Swap</h4>
                    </div>
                    <p className="text-sm text-muted-foreground font-medium group-hover:text-foreground transition-colors">Swap your afternoon cookie for a high-protein Greek yogurt bowl.</p>
                  </div>
                  <div className="kyzen-glass rounded-2xl p-6 border-border/50 hover:border-primary/30 transition-all cursor-pointer group">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <h4 className="font-bold text-sm uppercase tracking-tight">Active Milestone</h4>
                    </div>
                    <p className="text-sm text-muted-foreground font-medium group-hover:text-foreground transition-colors">You're 2 days away from hitting your 10,000 steps weekly average!</p>
                  </div>
                </div>
              </CardContent>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="kyzen-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Recent Logs</h3>
                <Link href="/logs" className="text-sm font-bold text-primary hover:underline">Full History</Link>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'Grilled Chicken Salad', cal: 450, time: '1:30 PM', tag: 'Lunch' },
                  { name: 'Berries & Spinach Smoothie', cal: 320, time: '8:15 AM', tag: 'Breakfast' }
                ].map((meal, i) => (
                  <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center kyzen-shadow-sm group-hover:scale-110 transition-transform">
                        <UtensilsCrossed className="w-6 h-6 text-primary/70" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground">{meal.name}</div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold uppercase">
                          <span>{meal.time}</span>
                          <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                          <span>{meal.tag}</span>
                        </div>
                      </div>
                    </div>
                    <div className="font-black text-primary">{meal.cal} <span className="text-[10px] uppercase">kcal</span></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="kyzen-card p-6 bg-secondary/5 border-secondary/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-secondary">Pantry AI</h3>
                <UtensilsCrossed className="w-6 h-6 text-secondary/50" />
              </div>
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-white kyzen-shadow-sm border border-secondary/10">
                  <div className="text-3xl font-black text-secondary mb-1">3 <span className="text-sm font-bold text-muted-foreground uppercase">Options</span></div>
                  <p className="text-sm text-muted-foreground font-medium">Personalized recipes found based on your current fridge inventory.</p>
                </div>
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-12 rounded-xl shadow-lg shadow-secondary/20">
                  Cook with AI
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Area */}
        <div className="space-y-10">
          <div className="kyzen-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Schedule</h3>
              <Clock className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="space-y-4">
              {[
                { label: 'Hydration Check-in', time: '3:00 PM', active: true, type: 'Water' },
                { label: 'HIIT Workout', time: '6:30 PM', active: false, type: 'Fitness' },
                { label: 'Dinner Logging', time: '8:00 PM', active: false, type: 'Meal' }
              ].map((rem, i) => (
                <div key={i} className={cn(
                  "flex items-center gap-4 p-4 rounded-2xl border transition-all",
                  rem.active ? "bg-primary/5 border-primary/20" : "bg-transparent border-transparent grayscale opacity-60"
                )}>
                  <div className={cn(
                    "w-3 h-3 rounded-full",
                    rem.active ? "bg-primary animate-pulse" : "bg-muted-foreground"
                  )} />
                  <div className="flex-1">
                    <div className="text-sm font-bold text-foreground">{rem.label}</div>
                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{rem.type}</div>
                  </div>
                  <div className="text-xs font-black text-primary">{rem.time}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="kyzen-card bg-primary p-8 text-white overflow-hidden relative group cursor-pointer">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-black mb-3 leading-tight">Pro Personalized Diet Plan</h3>
              <p className="text-white/80 font-medium mb-8 leading-relaxed">
                Unlock biological meal sequencing and advanced nutrient timing for peak metabolic performance.
              </p>
              <Button variant="secondary" className="w-full h-12 font-bold bg-white text-primary hover:bg-white/90 rounded-xl">
                Start Pro Trial
              </Button>
            </div>
          </div>

          <div className="kyzen-card p-6 border-dashed border-2 border-muted hover:border-primary/30 transition-colors cursor-pointer group">
            <div className="flex flex-col items-center text-center py-4">
              <div className="w-12 h-12 rounded-full bg-muted group-hover:bg-primary/10 flex items-center justify-center mb-4 transition-colors">
                <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
              </div>
              <h4 className="font-bold text-sm">Add New Widget</h4>
              <p className="text-xs text-muted-foreground font-medium mt-1">Customize your mission control</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
