"use client";

import { ReactNode } from "react";

interface TabsProps {
  children: ReactNode;
  value: string;
  onValueChange: (value: string) => void;
}

interface TabsListProps {
  children: ReactNode;
}

interface TabsTriggerProps {
  value: string;
  children: ReactNode;
  isActive?: boolean;
  onClick: () => void;
}

interface TabsContentProps {
  value: string;
  children: ReactNode;
  activeValue: string;
}

export function Tabs({ children, value, onValueChange }: TabsProps) {
  return (
    <div className="w-full">
      {children}
    </div>
  );
}

export function TabsList({ children }: TabsListProps) {
  return (
    <div className="flex bg-surface rounded-lg p-1 mb-4 shadow-card">
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children, isActive, onClick }: TabsTriggerProps) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
          ? "bg-primary text-white"
          : "text-text-secondary hover:text-text-primary"
      }`}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, activeValue }: TabsContentProps) {
  if (value !== activeValue) return null;
  
  return (
    <div className="animate-fade-in">
      {children}
    </div>
  );
}
