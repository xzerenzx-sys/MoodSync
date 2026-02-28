
"use client";

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Smile, Settings, User } from 'lucide-react';
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const Navigation: React.FC = () => {
  const avatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-secondary/20 h-16">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="bg-accent p-1.5 rounded-xl text-white">
            <Smile className="h-6 w-6" />
          </div>
          <span className="text-xl font-headline font-bold text-primary-foreground tracking-tight">MoodSync</span>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-secondary/40">
            <Settings className="h-5 w-5" />
          </Button>
          <div className="h-6 w-px bg-secondary/30 mx-1" />
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-primary-foreground leading-none">Alex Rivera</p>
              <p className="text-xs text-muted-foreground mt-1">Free Plan</p>
            </div>
            <Avatar className="h-9 w-9 border-2 border-accent/10">
              <AvatarImage src={avatar?.imageUrl} alt="User" />
              <AvatarFallback><User /></AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </nav>
  );
};
