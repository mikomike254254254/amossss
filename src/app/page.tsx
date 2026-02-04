'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Globe, ShieldCheck, Zap, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="font-display text-xl font-bold tracking-tight">creatives.ke</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-primary transition-colors">How it Works</Link>
            <Link href="#commissioners" className="hover:text-primary transition-colors">Commissioners</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button className="btn-primary" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="container relative z-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <span className="text-primary text-xs font-bold uppercase tracking-wider">Premium Agency Marketplace</span>
                </div>
                <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
                  Build your vision with <span className="text-primary">East Africa&apos;s</span> top talent.
                </h1>
                <p className="text-muted-foreground text-xl mb-10 max-w-2xl">
                  Managed software development with built-in trust. From apps to enterprise systems, we handle the complexity so you can focus on growth.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="btn-primary h-12 px-8 text-lg" asChild>
                    <Link href="/signup">Start Your Project <ArrowRight className="ml-2 h-5 w-5" /></Link>
                  </Button>
                  <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-foreground" asChild>
                    <Link href="#how-it-works">How it Works</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Hero Decoration */}
          <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10">
            <div className="absolute inset-0 header-gradient clip-path-slant" />
          </div>
        </section>

        {/* Bento Features Section */}
        <section id="features" className="py-24 bg-secondary/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">Why choose creatives.ke?</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                We&apos;ve built a platform that solves the common headaches of outsourced software development.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-8 card-bento p-8 flex flex-col justify-between overflow-hidden relative group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <ShieldCheck className="text-primary h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Secure Escrow System</h3>
                  <p className="text-muted-foreground max-w-md">
                    Your funds are safe. We hold deposits in escrow and only release them when you approve the milestones.
                    Unfair termination? You get a 110% refund.
                  </p>
                </div>
                <div className="mt-8 flex gap-2">
                  <div className="h-2 w-24 bg-primary/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      animate={{ width: ["0%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-4 card-bento p-8 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-500">
                  <Globe className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Regional Expertise</h3>
                <p className="text-muted-foreground">
                  Access the best developers across Kenya and East Africa, vetted for quality and communication.
                </p>
              </div>

              <div className="md:col-span-4 card-bento p-8">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6 text-orange-500">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Milestone Driven</h3>
                <p className="text-muted-foreground">
                  Projects are broken down into clear, manageable milestones. Track progress in real-time.
                </p>
              </div>

              <div className="md:col-span-8 card-bento p-8 flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-6 text-green-500">
                    <MessageSquare className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Direct Communication</h3>
                  <p className="text-muted-foreground">
                    Unified project page with threaded chat, file sharing, and dedicated support from your commissioner.
                  </p>
                </div>
                <div className="flex-1 w-full bg-secondary rounded-lg p-4 border border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-[10px] font-bold uppercase">Live Activity</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-background rounded w-3/4 animate-pulse" />
                    <div className="h-4 bg-background rounded w-1/2 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container">
            <div className="header-gradient rounded-3xl p-12 text-white text-center relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">Ready to start building?</h2>
                <p className="text-white/80 text-xl mb-10 max-w-xl mx-auto">
                  Join hundreds of businesses that trust creatives.ke for their software development needs.
                </p>
                <Button size="lg" variant="secondary" className="h-14 px-10 text-xl font-bold text-primary hover:text-primary-foreground" asChild>
                  <Link href="/signup">Get Started Now</Link>
                </Button>
              </div>
              <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <span className="font-display text-xl font-bold tracking-tight text-white">creatives.ke</span>
              </div>
              <p className="text-background/60 text-sm">
                Kenya & East Africa&apos;s premium managed software development marketplace.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-background/60">
                <li><Link href="#" className="hover:text-white transition-colors">How it Works</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Commissioners</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Developers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-background/60">
                <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-background/60">
                <li><Link href="#" className="hover:text-white transition-colors">Twitter</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">LinkedIn</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Instagram</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/10 pt-8 text-center text-sm text-background/40">
            <p>© {new Date().getFullYear()} creatives.ke. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
