'use client';

import { AppState } from '@/types';
import { Sun, Moon, Scan, Zap, Shield, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

interface TopBarProps {
  appState: AppState;
  onThemeToggle: () => void;
  onSceneChange: (scene: string) => void;
}

export function TopBar({ appState, onThemeToggle, onSceneChange }: TopBarProps) {
  const scenes = [
    { id: 'away', label: 'Away', icon: Shield },
    { id: 'night', label: 'Night', icon: Moon },
    { id: 'eco', label: 'Eco', icon: Leaf },
  ];

  return (
    <header className="h-16 border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
      <div className="h-full flex items-center justify-between px-6">
        {/* Demo mode indicator */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
            🎭 Demo Mode
          </div>

          {/* Scene buttons */}
          <div className="hidden md:flex items-center gap-2">
            {scenes.map((scene) => {
              const Icon = scene.icon;
              return (
                <motion.button
                  key={scene.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSceneChange(scene.id)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 rounded-lg text-sm transition-colors border border-gray-700/50 hover:border-gray-600"
                >
                  <Icon size={14} />
                  {scene.label}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 transition-colors border border-gray-700/50 hover:border-gray-600"
          >
            <Scan size={18} />
          </motion.button>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onThemeToggle}
            className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 transition-colors border border-gray-700/50 hover:border-gray-600"
          >
            {appState.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
        </div>
      </div>
    </header>
  );
}