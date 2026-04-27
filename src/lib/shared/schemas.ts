import { z } from 'zod';

// --- Shared Schemas ---

export const UserSchema = z.object({
  uid: z.string(),
  email: z.string().email(),
  displayName: z.string().optional(),
  photoURL: z.string().optional(),
  onboarded: z.boolean().default(false),
  healthProfile: z.object({
    age: z.number().min(1).max(120).optional(),
    gender: z.enum(['male', 'female', 'other']).optional(),
    weight: z.number().optional(), // in kg
    height: z.number().optional(), // in cm
    activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'very_active']).optional(),
    dietaryPreferences: z.array(z.string()).default([]),
    allergies: z.array(z.string()).default([]),
    healthGoals: z.array(z.string()).default([]),
  }).optional(),
  stats: z.object({
    dailyCaloriesTarget: z.number().default(2000),
    proteinTarget: z.number().default(150),
    carbsTarget: z.number().default(250),
    fatsTarget: z.number().default(60),
  }).optional(),
});

export const MealLogSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  timestamp: z.date().or(z.string()),
  name: z.string(),
  calories: z.number(),
  protein: z.number(),
  carbs: z.number(),
  fats: z.number(),
  imageUrl: z.string().optional(),
  category: z.enum(['breakfast', 'lunch', 'dinner', 'snack']),
  isSwapRecommended: z.boolean().default(false),
});

export const RecipeSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  description: z.string(),
  ingredients: z.array(z.object({
    item: z.string(),
    amount: z.string(),
  })),
  instructions: z.array(z.string()),
  nutrition: z.object({
    calories: z.number(),
    protein: z.number(),
    carbs: z.number(),
    fats: z.number(),
  }),
  prepTime: z.number(), // in minutes
  difficulty: z.enum(['easy', 'medium', 'hard']),
  tags: z.array(z.string()).default([]),
});

export const MealSwapSchema = z.object({
  originalMeal: z.string(),
  alternativeMeal: z.string(),
  reason: z.string(),
  benefits: z.array(z.string()),
  nutritionalDifference: z.object({
    caloriesSaved: z.number(),
    proteinGained: z.number(),
  }),
});

export const HabitSchema = z.object({
  userId: z.string(),
  date: z.string(), // YYYY-MM-DD
  score: z.number().min(0).max(100),
  activities: z.object({
    waterIntake: z.number(), // liters
    exerciseMinutes: z.number(),
    sleepHours: z.number(),
    loggedMeals: z.number(),
  }),
});

export const ReminderSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  title: z.string(),
  time: z.string(), // HH:mm
  days: z.array(z.number()), // 0-6
  enabled: z.boolean().default(true),
  type: z.enum(['water', 'meal', 'habit', 'medication']),
});

// --- Types ---

export type User = z.infer<typeof UserSchema>;
export type MealLog = z.infer<typeof MealLogSchema>;
export type Recipe = z.infer<typeof RecipeSchema>;
export type MealSwap = z.infer<typeof MealSwapSchema>;
export type Habit = z.infer<typeof HabitSchema>;
export type Reminder = z.infer<typeof ReminderSchema>;
