"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Utensils, 
  ArrowLeftRight, 
  History, 
  Calendar, 
  ShoppingBag, 
  TrendingUp, 
  Activity,
  UserCircle,
  LogOut,
  Leaf,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { auth } from '@/lib/firebase/config';
import { signOut } from 'firebase/auth';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { name: 'Meal Swaps', icon: ArrowLeftRight, href: '/swaps' },
  { name: 'Pantry Recipes', icon: Utensils, href: '/recipes' },
  { name: 'Diet Plans', icon: Utensils, href: '/diet' },
  { name: 'Habit Scoring', icon: Activity, href: '/habits' },
  { name: 'Meal Log', icon: History, href: '/logs' },
  { name: 'Progress', icon: TrendingUp, href: '/progress' },
  { name: 'Grocery List', icon: ShoppingBag, href: '/grocery' },
  { name: 'Schedule', icon: Calendar, href: '/schedule' },
];

export function Sidebar() {
  const pathname = usePathname();

  const handleSignOut = async () => {
    await signOut(auth);
  };

  return (
    <div className="w-72 bg-white/80 backdrop-blur-2xl border-r border-border/50 flex flex-col h-screen fixed left-0 top-0 z-50 kyzen-shadow-sm">
      <div className="p-8 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl wellness-gradient flex items-center justify-center shadow-lg shadow-primary/20 transition-transform hover:scale-110">
          <Leaf className="text-white w-6 h-6" />
        </div>
        <span className="text-2xl font-black tracking-tight text-primary">Kyzen</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center justify-between group px-4 py-3 rounded-2xl transition-all duration-300",
                isActive 
                  ? "bg-primary text-white kyzen-shadow-md" 
                  : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
              )}
            >
              <div className="flex items-center gap-4">
                <item.icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-white" : "text-muted-foreground group-hover:text-primary"
                )} />
                <span className="font-semibold tracking-wide">{item.name}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4 text-white/70" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-border/30 bg-muted/5">
        <Link
          href="/profile"
          className="flex items-center gap-4 px-4 py-3 rounded-2xl text-muted-foreground hover:bg-primary/5 hover:text-primary transition-all duration-300 group"
        >
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
            <UserCircle className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-foreground group-hover:text-primary">Profile</span>
            <span className="text-xs opacity-70">Wellness Explorer</span>
          </div>
        </Link>
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-destructive hover:bg-destructive/5 transition-all duration-300 mt-2 group"
        >
          <div className="w-10 h-10 rounded-full bg-destructive/5 flex items-center justify-center group-hover:bg-destructive/10">
            <LogOut className="w-5 h-5" />
          </div>
          <span className="font-bold">Sign Out</span>
        </button>
      </div>
    </div>
  );
}
