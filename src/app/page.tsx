"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Leaf, 
  ArrowRight, 
  Sparkles, 
  Activity, 
  Brain, 
  ShieldCheck, 
  ChevronDown,
  Zap,
  Target,
  Heart
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f9f9f8] overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-border/30 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl wellness-gradient flex items-center justify-center shadow-lg shadow-primary/20">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-primary">Kyzen</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#science" className="hover:text-primary transition-colors">The Science</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Membership</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="font-bold text-primary">Login</Button>
            </Link>
            <Link href="/login">
              <Button className="kyzen-button-primary shadow-xl shadow-primary/20">Start Your Journey</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] wellness-gradient-soft rounded-full blur-[120px] opacity-30" />
          <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[100px] opacity-20" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-black tracking-[0.2em] uppercase">
              <Sparkles className="w-4 h-4" />
              Intelligence Meets Wellness
            </div>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-foreground leading-[0.85] text-balance">
              Metabolic health, <br />
              <span className="text-primary italic">refined by AI.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
              Kyzen is your biological concierge. We merge precision nutrition, real-time metabolic insights, and AI-driven behavior design into a single, premium experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Link href="/login">
                <Button size="lg" className="h-16 px-10 text-lg kyzen-button-primary shadow-2xl shadow-primary/30 group">
                  Begin Transformation <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-16 px-10 text-lg kyzen-button-secondary kyzen-glass">
                Explore the Science
              </Button>
            </div>
          </motion.div>

          {/* Hero App Mockup Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="mt-24 relative max-w-5xl mx-auto"
          >
            <div className="kyzen-card p-4 bg-white/40 backdrop-blur-md border-white/20 shadow-[0px_40px_100px_-20px_rgba(0,109,55,0.15)] rounded-[2.5rem]">
              <div className="bg-white rounded-[2rem] overflow-hidden shadow-2xl aspect-[16/9] relative group">
                <div className="absolute inset-0 wellness-gradient opacity-10 group-hover:opacity-20 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center flex-col gap-6">
                  <div className="w-24 h-24 rounded-3xl wellness-gradient flex items-center justify-center shadow-2xl shadow-primary/40 animate-pulse">
                    <Activity className="text-white w-12 h-12" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-black text-primary uppercase tracking-widest">System Initializing</div>
                    <div className="text-muted-foreground font-bold mt-2">Syncing with your biological markers...</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -left-12 top-1/4 kyzen-glass p-6 rounded-2xl shadow-xl animate-bounce duration-[4000ms]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-500">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-black tracking-tight">Energy Peak</div>
                  <div className="text-xs text-muted-foreground">Optimal performance zone</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-12 bottom-1/4 kyzen-glass p-6 rounded-2xl shadow-xl animate-bounce duration-[5000ms]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-500">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-black tracking-tight">Heart Rate</div>
                  <div className="text-xs text-muted-foreground">Stable at 68 BPM</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
            <h2 className="text-sm font-black text-primary tracking-[0.3em] uppercase">Core Capabilities</h2>
            <p className="text-5xl md:text-6xl font-black tracking-tight leading-tight">Everything you need for peak performance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Predictive Nutrition",
                desc: "AI that forecasts energy crashes and suggests precise metabolic interventions before they happen.",
                icon: Brain,
                color: "text-primary",
                bg: "bg-primary/5"
              },
              {
                title: "Biological Sequencing",
                desc: "Advanced meal timing based on your unique circadian rhythm and activity intensity.",
                icon: Target,
                color: "text-secondary",
                bg: "bg-secondary/5"
              },
              {
                title: "Behavior Architecture",
                desc: "Subtle, non-intrusive habit design that transforms your wellness identity permanently.",
                icon: Activity,
                color: "text-orange-500",
                bg: "bg-orange-50"
              }
            ].map((feature, i) => (
              <div key={i} className="space-y-6 group p-8 rounded-[2rem] hover:bg-[#f9f9f8] transition-all duration-500">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500 shadow-sm", feature.bg)}>
                  <feature.icon className={cn("w-8 h-8", feature.color)} />
                </div>
                <h3 className="text-2xl font-black tracking-tight">{feature.title}</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">{feature.desc}</p>
                <Link href="/login" className="flex items-center gap-2 text-primary font-bold text-sm hover:gap-4 transition-all uppercase tracking-widest">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto kyzen-card wellness-gradient p-12 md:p-24 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10 space-y-8">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">Ready for your metabolic peak?</h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-medium">
              Join the waitlist or start your 14-day premium transformation journey today.
            </p>
            <div className="pt-4">
              <Link href="/login">
                <Button size="lg" className="h-16 px-12 text-lg bg-white text-primary hover:bg-white/90 font-black rounded-xl shadow-2xl">
                  Start Your Journey
                </Button>
              </Link>
            </div>
          </div>
          {/* Background shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 blur-3xl" />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border/30 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg wellness-gradient flex items-center justify-center">
              <Leaf className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tighter text-primary">Kyzen</span>
          </div>
          <div className="text-muted-foreground text-sm font-medium">
            © 2026 Kyzen Intelligence Wellness. All rights reserved.
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
