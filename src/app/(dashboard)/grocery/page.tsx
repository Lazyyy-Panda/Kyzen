"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, Plus, Trash2, CheckCircle2, MoreVertical, Share2 } from 'lucide-react';

const initialItems = [
  { id: '1', name: 'Organic Spinach', category: 'Produce', checked: false },
  { id: '2', name: 'Quinoa', category: 'Grains', checked: true },
  { id: '3', name: 'Avocado', category: 'Produce', checked: false },
  { id: '4', name: 'Greek Yogurt', category: 'Dairy', checked: false },
  { id: '5', name: 'Wild Salmon', category: 'Proteins', checked: false },
];

export default function GroceryListPage() {
  const [items, setItems] = useState(initialItems);
  const [newItem, setNewItem] = useState("");

  const addItem = () => {
    if (!newItem) return;
    setItems([...items, { id: Date.now().toString(), name: newItem, category: 'General', checked: false }]);
    setNewItem("");
  };

  const toggleItem = (id: string) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const checkedCount = items.filter(i => i.checked).length;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Grocery List</h1>
          <p className="text-muted-foreground">Smart shopping for your health goals.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon"><Share2 className="w-4 h-4" /></Button>
          <Button variant="outline" size="icon"><MoreVertical className="w-4 h-4" /></Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-3 space-y-6">
          <Card className="glass-card">
            <CardContent className="p-4 flex gap-4">
              <Input 
                placeholder="Add item..." 
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addItem()}
                className="flex-1"
              />
              <Button onClick={addItem} className="wellness-gradient">
                <Plus className="w-4 h-4 mr-2" /> Add
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {['Produce', 'Proteins', 'Grains', 'Dairy', 'General'].map(category => {
              const categoryItems = items.filter(i => i.category === category);
              if (categoryItems.length === 0) return null;

              return (
                <div key={category} className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary/70 ml-2">
                    {category}
                  </h3>
                  <div className="space-y-2">
                    {categoryItems.map(item => (
                      <div 
                        key={item.id} 
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                          item.checked 
                            ? 'bg-muted/30 border-transparent opacity-60' 
                            : 'bg-card border-border hover:border-primary/30'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <Checkbox 
                            checked={item.checked} 
                            onCheckedChange={() => toggleItem(item.id)}
                            id={item.id}
                          />
                          <label 
                            htmlFor={item.id} 
                            className={`font-medium cursor-pointer ${item.checked ? 'line-through' : ''}`}
                          >
                            {item.name}
                          </label>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                          <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="md:col-span-1 space-y-6">
          <Card className="glass-card sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg">Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span className="font-bold">{checkedCount} / {items.length}</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-500" 
                    style={{ width: `${(checkedCount / items.length) * 100}%` }} 
                  />
                </div>
              </div>
              
              <div className="pt-4 border-t border-border space-y-4">
                <div className="flex items-center gap-2 text-sm text-primary">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>3 Items match your diet plan</span>
                </div>
                <Button variant="outline" className="w-full">Auto-fill from Plan</Button>
                <Button className="w-full wellness-gradient">Checkout Sync</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
