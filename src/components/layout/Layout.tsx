import React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import type { Page } from '../../types';

interface LayoutProps {
  page: Page;
  onNavigate: (page: Page) => void;
  children: React.ReactNode;
}

export function Layout({ page, onNavigate, children }: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-app-bg">
      <Sidebar current={page} onChange={onNavigate} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar page={page} />
        <main className="flex-1 overflow-y-auto p-6 bg-app-bg">
          {children}
        </main>
      </div>
    </div>
  );
}
