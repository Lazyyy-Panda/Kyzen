"use client";

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase/config';
import { collection, addDoc, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { parseMealNutrition } from '@/app/actions/ai-actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { History, Sparkles, Loader2, Plus, ArrowRight } from 'lucide-react';
import { MealLog } from '@/lib/shared/schemas';

const logSchema = z.object({
  description: z.string().min(3, "Please describe what you ate"),
});

export default function MealLogPage() {
  const { user } = useAuth();
  const [logs, setLogs] = useState<MealLog[]>([]);
  const [isParsing, setIsParsing] = useState(false);
  const [loading, setLoading] = useState(true);

  const form = useForm<z.infer<typeof logSchema>>({
    resolver: zodResolver(logSchema),
    defaultValues: { description: "" },
  });

  useEffect(() => {
    if (user) fetchLogs();
  }, [user]);

  async function fetchLogs() {
    try {
      const q = query(
        collection(db, 'mealLogs'), 
        where('userId', '==', user?.uid),
        orderBy('timestamp', 'desc')
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data(),
        timestamp: (doc.data().timestamp as Timestamp).toDate()
      })) as MealLog[];
      setLogs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(values: z.infer<typeof logSchema>) {
    if (!user) return;
    setIsParsing(true);
    try {
      const nutrition = await parseMealNutrition(values.description);
      const newLog: Omit<MealLog, 'id'> = {
        userId: user.uid,
        name: nutrition.name,
        calories: nutrition.calories,
        protein: nutrition.protein,
        carbs: nutrition.carbs,
        fats: nutrition.fats,
        category: nutrition.category || 'lunch',
        timestamp: new Date(),
        isSwapRecommended: false,
      };
      await addDoc(collection(db, 'mealLogs'), {
        ...newLog,
        timestamp: Timestamp.fromDate(newLog.timestamp as Date)
      });
      form.reset();
      fetchLogs();
    } catch (err) {
      console.error(err);
    } finally {
      setIsParsing(false);
    }
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold">Meal Log & Insights</h1>
        <p className="text-muted-foreground">Keep track of your nutrition with AI precision.</p>
      </header>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Plus className="text-primary" /> Log New Meal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-4">
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input 
                        placeholder="e.g., Avocado toast with two poached eggs and a side of spinach" 
                        {...field} 
                        className="h-12"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="h-12 wellness-gradient" disabled={isParsing}>
                {isParsing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" /> Log with AI
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <History className="text-primary w-5 h-5" /> Recent History
        </h2>
        
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => <Card key={i} className="h-24 glass-card animate-pulse" />)}
          </div>
        ) : logs.length === 0 ? (
          <p className="text-center text-muted-foreground py-12 bg-muted/20 rounded-xl border border-dashed">
            No meals logged yet. Start by describing your first meal above.
          </p>
        ) : (
          <div className="space-y-4">
            {logs.map((log) => (
              <Card key={log.id} className="glass-card overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-0 flex items-stretch">
                  <div className="w-2 wellness-gradient" />
                  <div className="flex-1 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{log.name}</h3>
                        <Badge variant="secondary" className="capitalize">{log.category}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {log.timestamp instanceof Date ? log.timestamp.toLocaleString() : 'Just now'}
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">Calories</div>
                        <div className="font-bold">{log.calories}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">Protein</div>
                        <div className="font-bold">{log.protein}g</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">Carbs</div>
                        <div className="font-bold">{log.carbs}g</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">Fats</div>
                        <div className="font-bold">{log.fats}g</div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <ArrowRight className="w-5 h-5 text-primary" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
