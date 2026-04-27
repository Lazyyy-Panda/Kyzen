"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase/config';
import { collection, addDoc, query, where, getDocs, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Plus, Trash2, Bell, Droplets, Utensils, Activity } from 'lucide-react';
import { Reminder } from '@/lib/shared/schemas';

export default function SchedulePage() {
  const { user } = useAuth();
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("08:00");

  useEffect(() => {
    if (user) fetchReminders();
  }, [user]);

  async function fetchReminders() {
    try {
      const q = query(collection(db, 'reminders'), where('userId', '==', user?.uid));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Reminder[];
      setReminders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function addReminder() {
    if (!user || !newTitle) return;
    try {
      const reminder: Omit<Reminder, 'id'> = {
        userId: user.uid,
        title: newTitle,
        time: newTime,
        days: [0, 1, 2, 3, 4, 5, 6],
        enabled: true,
        type: 'habit',
      };
      await addDoc(collection(db, 'reminders'), reminder);
      setNewTitle("");
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  }

  async function toggleReminder(id: string, enabled: boolean) {
    try {
      await updateDoc(doc(db, 'reminders', id), { enabled: !enabled });
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  }

  async function deleteReminder(id: string) {
    try {
      await deleteDoc(doc(db, 'reminders', id));
      fetchReminders();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Schedule & Reminders</h1>
          <p className="text-muted-foreground">Stay consistent with your wellness routine.</p>
        </div>
        <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 px-4 py-2">
          {reminders.length} Active Reminders
        </Badge>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="md:col-span-1 glass-card h-fit">
          <CardHeader>
            <CardTitle className="text-xl">Add Reminder</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">What should we remind you?</label>
              <Input 
                placeholder="Drink water, take vitamins..." 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Time</label>
              <Input 
                type="time" 
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
              />
            </div>
            <Button className="w-full wellness-gradient" onClick={addReminder}>
              <Plus className="w-4 h-4 mr-2" /> Add to Schedule
            </Button>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Bell className="text-primary w-5 h-5" /> Today's Routine
          </h2>
          
          {loading ? (
            <div className="space-y-3">
              {[1, 2].map(i => <Card key={i} className="h-20 glass-card animate-pulse" />)}
            </div>
          ) : reminders.length === 0 ? (
            <div className="text-center py-16 bg-muted/20 rounded-2xl border border-dashed border-muted-foreground/30">
              <Calendar className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">Your schedule is clear. Add a reminder to stay on track!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reminders.map((rem) => (
                <Card key={rem.id} className={`glass-card transition-all duration-300 ${!rem.enabled ? 'opacity-60' : 'border-primary/20'}`}>
                  <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        {rem.title.toLowerCase().includes('water') ? <Droplets /> : 
                         rem.title.toLowerCase().includes('eat') || rem.title.toLowerCase().includes('meal') ? <Utensils /> :
                         <Activity />}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{rem.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-3 h-3" /> {rem.time}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Switch 
                        checked={rem.enabled} 
                        onCheckedChange={() => toggleReminder(rem.id!, rem.enabled)}
                      />
                      <Button variant="ghost" size="icon" onClick={() => deleteReminder(rem.id!)}>
                        <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
