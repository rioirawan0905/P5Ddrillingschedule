import React from 'react';
import { User } from 'firebase/auth';
import { LayoutDashboard, Users, Plane, LogOut, Database, User as UserIcon, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  activeTab: 'dashboard' | 'personnel' | 'flights' | 'settings';
  onTabChange: (tab: 'dashboard' | 'personnel' | 'flights' | 'settings') => void;
  onLogout: () => void;
}

export function Layout({ children, user, activeTab, onTabChange, onLogout }: LayoutProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'personnel', label: 'Crew Roster', icon: Users },
    { id: 'flights', label: 'Ticketing', icon: Plane },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <div className="h-screen flex flex-col overflow-hidden font-sans transition-colors duration-300" style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text)' }}>
      {/* Header */}
      <header className="h-16 border-b flex items-center justify-between px-6 shrink-0 z-30 transition-colors duration-300" style={{ borderColor: 'var(--theme-border)', backgroundColor: 'var(--theme-header)' }}>
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white shadow-lg shadow-blue-900/20">
            P5
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight uppercase text-white leading-none">Phase 5 Drilling Operations</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">Personnel Schedule & Flight Control</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <nav className="flex gap-6 items-center text-[11px] font-medium uppercase tracking-wider">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "transition-colors",
                  activeTab === item.id ? "text-blue-400" : "text-slate-500 hover:text-white"
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
          
          <div className="h-8 w-[1px] bg-white/10 mx-2"></div>
          
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-semibold leading-none text-white">{user.displayName?.split(' ')[0] || 'Staff'}. {user.displayName?.split(' ')[1]?.charAt(0) || 'M'}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Administrator</p>
            </div>
            <div className="relative group">
              {user.photoURL ? (
                <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full border border-white/10" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center">
                  <UserIcon size={14} className="text-slate-400" />
                </div>
              )}
              {/* Optional Logout Dropdown or similar could go here */}
            </div>
            <button 
              onClick={onLogout}
              className="text-slate-500 hover:text-red-400 transition-colors"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout Area */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Subheader / Status Bar */}
        <div className="h-8 border-b px-6 flex items-center justify-between text-[9px] uppercase tracking-[0.2em] shrink-0 transition-colors duration-300" style={{ backgroundColor: 'var(--theme-status)', borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}>
          <div className="flex gap-4">
            <span>Terminal: 05-ALPHA</span>
            <span style={{ color: 'var(--theme-text)' }}>Section: {activeTab}</span>
          </div>
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-1">
              <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></div> 
              Satellite Link Active
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-6 custom-scrollbar transition-colors duration-300" style={{ backgroundColor: 'var(--theme-bg)' }}>
          <div className="max-w-[1400px] mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Footer Status Bar */}
      <footer className="h-8 border-t px-6 flex items-center justify-between text-[9px] uppercase tracking-[0.2em] shrink-0 transition-colors duration-300" style={{ backgroundColor: 'var(--theme-header)', borderColor: 'var(--theme-border)', color: 'var(--theme-text-muted)' }}>
        <div className="flex gap-6">
          <span>System Time: {new Date().toLocaleTimeString('en-US', { hour12: false })} UTC</span>
          <span>LAT: 58.9690° N</span>
          <span>LONG: 5.7331° E</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="text-slate-400 tracking-normal font-mono uppercase">v5.1.0 Phase 5 Production Build</span>
        </div>
      </footer>
    </div>
  );
}
