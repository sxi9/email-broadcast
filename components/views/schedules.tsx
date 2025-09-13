'use client';

import { Calendar, Clock, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export function Schedules() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Calendar size={24} />
          Schedules & Automation
        </h1>
        <p className="text-gray-400 mt-1">Time-based device controls</p>
      </div>

      <div className="text-center py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto"
        >
          <div className="p-8 bg-gray-800/30 rounded-2xl border border-gray-700/50">
            <Clock size={64} className="mx-auto text-gray-500 mb-6" />
            <h3 className="text-xl font-semibold text-white mb-3">
              Coming Soon
            </h3>
            <p className="text-gray-400 mb-6">
              Create time-based automations for your smart home devices. Set schedules, 
              triggers, and custom routines to make your home truly intelligent.
            </p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg border border-blue-500/30 transition-colors"
            >
              <Plus size={18} />
              Create Schedule
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}