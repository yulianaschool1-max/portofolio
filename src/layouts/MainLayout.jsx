import React from 'react';
import { Outlet } from 'react-router-dom';
import { DarkModeProvider } from '@/contexts/DarkModeContext';
import { Toaster } from '@/components/ui/toaster';

function MainLayout() {
  return (
    <DarkModeProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Outlet />
        <Toaster />
      </div>
    </DarkModeProvider>
  );
}

export default MainLayout;