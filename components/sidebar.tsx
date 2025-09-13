'use client';

import { View } from '@/types';
import { 
  LayoutDashboard, 
  Home, 
  Lightbulb, 
  Calendar, 
  AlertTriangle, 
  Settings,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const navigationItems = [
  { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'rooms' as View, label: 'Rooms', icon: Home },
  { id: 'devices' as View, label: 'Devices', icon: Lightbulb },
  { id: 'schedules' as View, label: 'Schedules', icon: Calendar },
  { id: 'alerts' as View, label: 'Alerts', icon: AlertTriangle },
  { id: 'settings' as View, label: 'Settings', icon: Settings },
];

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-gray-800 border border-gray-700"
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        <motion.aside
          initial={false}
          animate={{
            x: 0,
          }}
          className={`
            fixed lg:relative left-0 top-0 z-40 h-screen w-64
            bg-gray-900/95 backdrop-blur-sm border-r border-gray-800
            lg:translate-x-0 transition-transform duration-300
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
        >
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="p-6 border-b border-gray-800">
              <h1 className="text-xl font-bold text-white">HomeFlow</h1>
              <p className="text-sm text-gray-400">Smart Home Control</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
              <ul className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  
                  return (
                    <li key={item.id}>
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          onViewChange(item.id);
                          setIsMobileMenuOpen(false); // Close on mobile
                        }}
                        className={`
                          w-full flex items-center gap-3 px-4 py-3 rounded-lg
                          text-left transition-all duration-200
                          ${isActive 
                            ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                            : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                          }
                        `}
                      >
                        <Icon size={20} />
                        <span className="font-medium">{item.label}</span>
                      </motion.button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom info */}
            <div className="p-4 border-t border-gray-800">
              <div className="text-xs text-gray-500">
                <p>Version 1.0.0</p>
                <p>Demo Mode Active</p>
              </div>
            </div>
          </div>
        </motion.aside>
      </AnimatePresence>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}