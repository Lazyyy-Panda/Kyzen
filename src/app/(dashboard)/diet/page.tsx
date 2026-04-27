"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Utensils, Zap, CheckCircle2, ChevronRight, Lock } from 'lucide-react';

const dietPlans = [
  {
    id: 'performance',
    title: 'High-Performance Fuel',
    description: 'Optimized for energy stability and muscle recovery.',
    focus: 'Protein & Slow Carbs',
    meals: [
      { type: 'Breakfast', name: 'Steel-cut oats with whey & berries' },
      { type: 'Lunch', name: 'Grilled chicken, sweet potato & broccoli' },
      { type: 'Dinner', name: 'Baked cod with asparagus & quinoa' },
    ]
  },
  {
    id: 'longevity',
    title: 'Longevity Focus',
    description: 'Plant-forward nutrition inspired by Blue Zone diets.',
    focus: 'Fiber & Antioxidants',
    meals: [
      { type: 'Breakfast', name: 'Chia seed pudding with walnuts' },
      { type: 'Lunch', name: 'Mediterranean chickpea salad' },
      { type: 'Dinner', name: 'Lentil stew with leafy greens' },
    ]
  }
];

export default function DietPlansPage() {
  const [selectedPlan, setSelectedPlan] = useState(dietPlans[0]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold">Personalized Diet Plans</h1>
        <p className="text-muted-foreground">Strategically designed sequences to meet your health goals.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          {dietPlans.map((plan) => (
            <Card 
              key={plan.id}
              className={`cursor-pointer transition-all duration-300 ${
                selectedPlan.id === plan.id 
                  ? 'border-primary ring-1 ring-primary bg-primary/5' 
                  : 'hover:border-primary/50'
              }`}
              onClick={() => setSelectedPlan(plan)}
            >
              <CardContent className="p-6">
                <Badge className="mb-2 bg-primary/10 text-primary border-none">{plan.focus}</Badge>
                <h3 className="font-bold text-lg">{plan.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
              </CardContent>
            </Card>
          ))}

          <Card className="glass-card border-dashed bg-muted/20">
            <CardContent className="p-6 text-center">
              <Lock className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-bold">Unlock Advanced Plans</h3>
              <p className="text-sm text-muted-foreground mt-1">Get 12+ more plans with Kyzen Pro.</p>
              <Button variant="outline" className="w-full mt-4">Upgrade Now</Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="glass-card">
            <CardHeader className="border-b border-border bg-muted/10">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-2xl">{selectedPlan.title}</CardTitle>
                  <CardDescription>Target: {selectedPlan.focus}</CardDescription>
                </div>
                <Button className="wellness-gradient">Set Active Plan</Button>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-8">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <Zap className="text-primary w-6 h-6 shrink-0" />
                  <p className="text-sm text-muted-foreground italic">
                    "This plan is synchronized with your current activity level (Moderate). It provides a 250kcal surplus on workout days to support muscle protein synthesis."
                  </p>
                </div>

                <div className="space-y-6">
                  {selectedPlan.meals.map((meal, i) => (
                    <div key={i} className="flex gap-6 items-start">
                      <div className="w-24 text-sm font-bold uppercase tracking-widest text-primary pt-1">
                        {meal.type}
                      </div>
                      <div className="flex-1 p-4 rounded-2xl bg-muted/30 border border-transparent hover:border-primary/20 transition-all group flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                            <Utensils className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                          <span className="font-medium">{meal.name}</span>
                        </div>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                          <ChevronRight className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-border">
                  <h4 className="font-bold mb-4">Key Benefits</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      'Enhanced metabolic flexibility',
                      'Reduced systemic inflammation',
                      'Improved glucose sensitivity',
                      'Optimized hormonal balance'
                    ].map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
