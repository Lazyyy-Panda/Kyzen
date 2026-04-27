"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase/config';
import { doc, updateDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Target, Utensils, User as UserIcon, ChevronRight, ChevronLeft, Sparkles, Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

const onboardingSchema = z.object({
  age: z.coerce.number().min(1).max(120),
  gender: z.enum(['male', 'female', 'other']),
  weight: z.coerce.number().min(30).max(300),
  height: z.coerce.number().min(100).max(250),
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'very_active']),
  dietaryPreferences: z.array(z.string()).default([]),
  healthGoals: z.array(z.string()).default([]),
});

const DIETARY_OPTIONS = ["Vegan", "Vegetarian", "Pescatarian", "Keto", "Paleo", "Gluten-Free", "Dairy-Free"];
const GOAL_OPTIONS = ["Weight Loss", "Muscle Gain", "Improve Energy", "Better Sleep", "Gut Health", "Longevity"];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const { user } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof onboardingSchema>>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      age: undefined,
      gender: undefined,
      weight: undefined,
      height: undefined,
      activityLevel: undefined,
      dietaryPreferences: [],
      healthGoals: [],
    },
  });

  const onSubmit = async (values: z.infer<typeof onboardingSchema>) => {
    if (!user) return;
    setIsSubmitting(true);
    setError(null);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        onboarded: true,
        healthProfile: values,
      });
      router.replace('/dashboard');
    } catch (err: any) {
      console.error("Onboarding error:", err);
      setError(err.message || "Failed to save profile. Please check your connection.");
      setIsSubmitting(false);
    }
  };

  const nextStep = async () => {
    const fields = step === 1 ? ['age', 'gender'] : step === 2 ? ['weight', 'height'] : step === 3 ? ['activityLevel', 'healthGoals'] : [];
    const isValid = await form.trigger(fields as any);
    if (isValid) setStep(s => s + 1);
  };
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f9f9f8] p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 wellness-gradient-soft rounded-full blur-3xl opacity-40" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/5 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="w-full max-w-2xl mb-12 text-center space-y-4 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-lg wellness-gradient flex items-center justify-center">
            <Leaf className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-tighter text-primary">Kyzen</span>
        </div>
        <h1 className="text-4xl font-black tracking-tight text-foreground">Personalizing your experience</h1>
        <p className="text-muted-foreground font-medium">We use these metrics to calibrate your biological baseline.</p>
        
        <div className="flex justify-between mt-8 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-muted -translate-y-1/2 z-0" />
          <div 
            className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 transition-all duration-500" 
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          />
          {[1, 2, 3, 4].map(i => (
            <div 
              key={i} 
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs z-10 transition-all duration-300",
                i <= step ? "bg-primary text-white shadow-lg shadow-primary/20 scale-110" : "bg-muted text-muted-foreground"
              )}
            >
              {i}
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-2xl kyzen-card relative z-10 border-none">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4"
                >
                  <CardHeader className="pb-8">
                    <CardTitle className="text-3xl font-black flex items-center gap-4">
                      <div className="p-3 rounded-2xl bg-primary/10">
                        <UserIcon className="text-primary w-6 h-6" />
                      </div>
                      Health Profile
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Biological Age</FormLabel>
                          <FormControl>
                            <Input className="kyzen-input h-14 text-lg" type="number" placeholder="e.g. 28" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Gender Identity</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="kyzen-input h-14 text-lg border-none">
                                <SelectValue placeholder="How do you identify?" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="rounded-2xl border-none shadow-2xl z-[100]">
                              <SelectItem value="male" className="rounded-xl py-3 px-4">Male</SelectItem>
                              <SelectItem value="female" className="rounded-xl py-3 px-4">Female</SelectItem>
                              <SelectItem value="other" className="rounded-xl py-3 px-4">Other / Prefer not to say</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4"
                >
                  <CardHeader className="pb-8">
                    <CardTitle className="text-3xl font-black flex items-center gap-4">
                      <div className="p-3 rounded-2xl bg-primary/10">
                        <Activity className="text-primary w-6 h-6" />
                      </div>
                      Body Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <FormField
                        control={form.control}
                        name="weight"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Current Weight (kg)</FormLabel>
                            <FormControl>
                              <Input className="kyzen-input h-14 text-lg" type="number" placeholder="70" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="height"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Height (cm)</FormLabel>
                            <FormControl>
                              <Input className="kyzen-input h-14 text-lg" type="number" placeholder="175" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </CardContent>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4"
                >
                  <CardHeader className="pb-8">
                    <CardTitle className="text-3xl font-black flex items-center gap-4">
                      <div className="p-3 rounded-2xl bg-primary/10">
                        <Target className="text-primary w-6 h-6" />
                      </div>
                      Lifestyle & Goals
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <FormField
                      control={form.control}
                      name="activityLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Daily Activity Intensity</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="kyzen-input h-14 text-lg border-none">
                                <SelectValue placeholder="Select activity level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="rounded-2xl border-none shadow-2xl z-[100]">
                              <SelectItem value="sedentary" className="rounded-xl py-3 px-4">Sedentary (Minimal movement)</SelectItem>
                              <SelectItem value="light" className="rounded-xl py-3 px-4">Lightly Active (1-2 walks/week)</SelectItem>
                              <SelectItem value="moderate" className="rounded-xl py-3 px-4">Moderately Active (3-4 workouts)</SelectItem>
                              <SelectItem value="active" className="rounded-xl py-3 px-4">Active (Daily intense movement)</SelectItem>
                              <SelectItem value="very_active" className="rounded-xl py-3 px-4">Very Active (Professional Athlete)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="space-y-6">
                      <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Primary Health Targets</FormLabel>
                      <div className="grid grid-cols-2 gap-4">
                        {GOAL_OPTIONS.map((goal) => (
                          <FormField
                            key={goal}
                            control={form.control}
                            name="healthGoals"
                            render={({ field }) => (
                              <div 
                                onClick={() => {
                                  const newVal = field.value?.includes(goal)
                                    ? field.value.filter(v => v !== goal)
                                    : [...(field.value || []), goal];
                                  field.onChange(newVal);
                                }}
                                className={cn(
                                  "flex items-center gap-3 p-4 rounded-2xl border-2 transition-all cursor-pointer group",
                                  field.value?.includes(goal) 
                                    ? "bg-primary/5 border-primary shadow-lg shadow-primary/10" 
                                    : "bg-white border-transparent hover:border-muted-foreground/20"
                                )}
                              >
                                <Checkbox
                                  className="border-2 rounded-full"
                                  checked={field.value?.includes(goal)}
                                />
                                <span className={cn("text-sm font-bold transition-colors", field.value?.includes(goal) ? "text-primary" : "text-foreground")}>
                                  {goal}
                                </span>
                              </div>
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4"
                >
                  <CardHeader className="pb-8">
                    <CardTitle className="text-3xl font-black flex items-center gap-4">
                      <div className="p-3 rounded-2xl bg-primary/10">
                        <Utensils className="text-primary w-6 h-6" />
                      </div>
                      Dietary Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="space-y-6">
                      <FormLabel className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Dietary Restrictions</FormLabel>
                      <div className="grid grid-cols-2 gap-4">
                        {DIETARY_OPTIONS.map((diet) => (
                          <FormField
                            key={diet}
                            control={form.control}
                            name="dietaryPreferences"
                            render={({ field }) => (
                              <div 
                                onClick={() => {
                                  const newVal = field.value?.includes(diet)
                                    ? field.value.filter(v => v !== diet)
                                    : [...(field.value || []), diet];
                                  field.onChange(newVal);
                                }}
                                className={cn(
                                  "flex items-center gap-3 p-4 rounded-2xl border-2 transition-all cursor-pointer group",
                                  field.value?.includes(diet) 
                                    ? "bg-primary/5 border-primary shadow-lg shadow-primary/10" 
                                    : "bg-white border-transparent hover:border-muted-foreground/20"
                                )}
                              >
                                <Checkbox
                                  className="border-2 rounded-full"
                                  checked={field.value?.includes(diet)}
                                />
                                <span className={cn("text-sm font-bold transition-colors", field.value?.includes(diet) ? "text-primary" : "text-foreground")}>
                                  {diet}
                                </span>
                              </div>
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 flex items-start gap-4">
                      <Sparkles className="w-6 h-6 text-primary shrink-0" />
                      <p className="text-sm font-medium text-muted-foreground italic">
                        "Your dietary choices help us fine-tune our AI recipe generator and meal swap engine."
                      </p>
                    </div>
                  </CardContent>
                </motion.div>
              )}
            </AnimatePresence>

            <CardFooter className="flex flex-col border-t border-muted/30 pt-10 mt-8 px-8 pb-8 gap-4">
              {error && (
                <div className="w-full p-4 rounded-xl bg-destructive/10 text-destructive text-sm font-bold text-center">
                  {error}
                </div>
              )}
              <div className="flex justify-between w-full">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={prevStep} className="kyzen-button-secondary h-14 px-8 gap-2" disabled={isSubmitting}>
                    <ChevronLeft className="w-5 h-5" /> Back
                  </Button>
                ) : (
                  <div />
                )}
                {step < 4 ? (
                  <Button type="button" onClick={nextStep} className="kyzen-button-primary h-14 px-10 gap-2">
                    Continue <ChevronRight className="w-5 h-5" />
                  </Button>
                ) : (
                  <Button type="submit" className="kyzen-button-primary h-14 px-12 gap-2 shadow-2xl shadow-primary/30" disabled={isSubmitting}>
                    {isSubmitting ? "Saving..." : "Complete Journey"} <ChevronRight className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </CardFooter>
          </form>
        </Form>
      </div>
      
      <p className="mt-12 text-muted-foreground text-xs font-bold uppercase tracking-[0.2em]">
        Step {step} of 4 • Biological Calibration In Progress
      </p>
    </div>
  );
}
