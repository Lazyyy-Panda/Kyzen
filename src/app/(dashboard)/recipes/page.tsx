"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generatePantryRecipe } from '@/app/actions/ai-actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Utensils, Sparkles, Loader2, Clock, BarChart, ChefHat, Check } from 'lucide-react';
import { Recipe } from '@/lib/shared/schemas';

const pantrySchema = z.object({
  ingredients: z.string().min(3, "Enter at least one ingredient"),
});

export default function PantryRecipesPage() {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof pantrySchema>>({
    resolver: zodResolver(pantrySchema),
    defaultValues: { ingredients: "" },
  });

  async function onSubmit(values: z.infer<typeof pantrySchema>) {
    setIsLoading(true);
    setRecipe(null);
    try {
      const ingredientList = values.ingredients.split(',').map(i => i.trim());
      const result = await generatePantryRecipe(ingredientList);
      setRecipe(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold">Pantry Recipe Concierge</h1>
        <p className="text-muted-foreground">Turn your available ingredients into chef-quality wellness meals.</p>
      </header>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Utensils className="text-primary" /> What's in your kitchen?
          </CardTitle>
          <CardDescription>
            List ingredients separated by commas (e.g., salmon, spinach, quinoa, lemon).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-4">
              <FormField
                control={form.control}
                name="ingredients"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input 
                        placeholder="Salmon, sweet potato, kale..." 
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
                    <Sparkles className="w-4 h-4 mr-2" /> Create Recipe
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {recipe && (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
          <Card className="glass-card overflow-hidden">
            <div className="wellness-gradient h-32 relative">
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-6 left-8">
                <CardTitle className="text-3xl text-white drop-shadow-md">{recipe.title}</CardTitle>
                <div className="flex gap-4 mt-2">
                  <Badge className="bg-white/20 backdrop-blur-md text-white border-white/30 flex gap-1 items-center">
                    <Clock className="w-3 h-3" /> {recipe.prepTime} min
                  </Badge>
                  <Badge className="bg-white/20 backdrop-blur-md text-white border-white/30 flex gap-1 items-center capitalize">
                    <BarChart className="w-3 h-3" /> {recipe.difficulty}
                  </Badge>
                </div>
              </div>
            </div>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-1 space-y-8">
                  <div>
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <ChefHat className="text-primary w-5 h-5" /> Ingredients
                    </h3>
                    <ul className="space-y-3">
                      {recipe.ingredients.map((ing, i) => (
                        <li key={i} className="flex justify-between items-center text-sm p-2 rounded-lg bg-muted/30">
                          <span className="font-medium">{ing.item}</span>
                          <span className="text-muted-foreground">{ing.amount}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                    <h3 className="font-bold text-sm mb-4 uppercase tracking-widest text-primary">Nutrition Summary</h3>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="space-y-1">
                        <div className="text-2xl font-bold">{recipe.nutrition.calories}</div>
                        <div className="text-[10px] text-muted-foreground uppercase font-bold">kcal</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-2xl font-bold">{recipe.nutrition.protein}g</div>
                        <div className="text-[10px] text-muted-foreground uppercase font-bold">Protein</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-4">Preparation</h3>
                    <div className="space-y-6">
                      {recipe.instructions.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                            {i + 1}
                          </div>
                          <p className="text-muted-foreground leading-relaxed pt-1">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-8 flex gap-4">
                    <Button className="flex-1 wellness-gradient h-12">Save to Recipes</Button>
                    <Button variant="outline" className="flex-1 h-12">Add Ingredients to Grocery</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
