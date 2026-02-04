import React from 'react';
import { AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
  canGoBack?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title, 
  currentView, 
  onNavigate, 
  onLogout,
  canGoBack = true 
}) => {
  
  const isHome = currentView === AppView.DASHBOARD;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-safe">
      {/* Header */}
      <header className="bg-primary text-white pt-safe sticky top-0 z-50 shadow-md">
        <div className="h-16 flex items-center px-4 justify-between">
          <div className="flex items-center gap-3">
            {canGoBack && !isHome && (
              <button 
                onClick={() => onNavigate(AppView.DASHBOARD)}
                className="p-2 -ml-2 rounded-full hover:bg-white/10 active:bg-white/20 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <h1 className="font-bold text-lg truncate max-w-[200px]">{title}</h1>
          </div>
          
          {isHome && (
            <button 
              onClick={onLogout}
              className="text-xs bg-white/10 px-3 py-1.5 rounded-lg hover:bg-white/20 transition-colors"
            >
              Salir
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 pb-24 overflow-y-auto no-scrollbar">
        {children}
      </main>

      {/* Bottom Nav (Only visible on Dashboard/Forms, logic handled nicely) */}
      {!isHome && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 z-40 pb-safe">
           <button 
             onClick={() => onNavigate(AppView.DASHBOARD)}
             className="w-full bg-slate-100 text-slate-700 font-semibold py-3 rounded-xl active:bg-slate-200 transition-colors"
           >
             Volver al Menú
           </button>
        </div>
      )}
    </div>
  );
};