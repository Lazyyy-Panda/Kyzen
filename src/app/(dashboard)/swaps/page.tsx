"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateHealthySwap } from '@/app/actions/ai-actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ArrowLeftRight, Sparkles, Loader2, CheckCircle2, TrendingDown, TrendingUp } from 'lucide-react';
import { MealSwap } from '@/lib/shared/schemas';

const swapSchema = z.object({
  mealName: z.string().min(3, "Please enter a meal name"),
});

export default function MealSwapsPage() {
  const [swap, setSwap] = useState<MealSwap | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof swapSchema>>({
    resolver: zodResolver(swapSchema),
    defaultValues: { mealName: "" },
  });

  async function onSubmit(values: z.infer<typeof swapSchema>) {
    setIsLoading(true);
    setSwap(null);
    try {
      const result = await generateHealthySwap(values.mealName);
      setSwap(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold">Healthy Meal Swaps</h1>
        <p className="text-muted-foreground">Discover nutrient-dense alternatives to your favorites.</p>
      </header>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <ArrowLeftRight className="text-primary" /> Find an Alternative
          </CardTitle>
          <CardDescription>
            Enter a meal you're craving or usually eat.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-4">
              <FormField
                control={form.control}
                name="mealName"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input 
                        placeholder="e.g., Pepperoni Pizza or Cheese Burger" 
                        {...field} 
                        className="h-12"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="h-12 wellness-gradient px-8" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" /> Generate Swap
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {swap && (
        <div className="animate-in fade-in zoom-in duration-500">
          <Card className="glass-card border-primary/20 overflow-hidden">
            <div className="wellness-gradient p-1" />
            <CardHeader className="bg-primary/5">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl text-primary">{swap.alternativeMeal}</CardTitle>
                  <CardDescription className="text-lg mt-1 font-medium">
                    Swap for: <span className="line-through opacity-60">{swap.originalMeal}</span>
                  </CardDescription>
                </div>
                <Badge variant="outline" className="bg-white border-primary/20 text-primary px-3 py-1">
                  Intelligent Choice
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-secondary" /> Why it works
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {swap.reason}
                  </p>
                  <div className="space-y-2 pt-2">
                    {swap.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" /> Nutritional Gains
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-orange-50 dark:bg-orange-950/20 p-4 rounded-xl border border-orange-100 dark:border-orange-900/30">
                      <div className="flex items-center gap-2 text-orange-600 mb-1">
                        <TrendingDown className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Calories Saved</span>
                      </div>
                      <div className="text-2xl font-bold">{swap.nutritionalDifference.caloriesSaved} kcal</div>
                    </div>
                    <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-xl border border-green-100 dark:border-green-900/30">
                      <div className="flex items-center gap-2 text-green-600 mb-1">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Protein Gained</span>
                      </div>
                      <div className="text-2xl font-bold">+{swap.nutritionalDifference.proteinGained}g</div>
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-secondary text-white hover:bg-secondary/90">
                    Add to Meal Plan
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
