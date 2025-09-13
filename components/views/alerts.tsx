'use client';

import { Alert } from '@/types';
import { motion } from 'framer-motion';
import { AlertTriangle, Info, AlertCircle } from 'lucide-react';

interface AlertsProps {
  alerts: Alert[];
}

export function Alerts({ alerts }: AlertsProps) {
  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'error': return AlertCircle;
      case 'warning': return AlertTriangle;
      case 'info': return Info;
    }
  };

  const getAlertStyles = (type: Alert['type']) => {
    switch (type) {
      case 'error': return 'bg-red-900/20 border-red-700/50 text-red-300';
      case 'warning': return 'bg-yellow-900/20 border-yellow-700/50 text-yellow-300';
      case 'info': return 'bg-blue-900/20 border-blue-700/50 text-blue-300';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <AlertTriangle size={24} />
          System Alerts
        </h1>
        <p className="text-gray-400 mt-1">{alerts.length} total alerts</p>
      </div>

      <div className="space-y-3">
        {alerts.map((alert, index) => {
          const Icon = getAlertIcon(alert.type);
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border ${getAlertStyles(alert.type)}`}
            >
              <div className="flex items-start gap-3">
                <Icon size={20} className="mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-medium">{alert.message}</p>
                  <p className="text-sm opacity-70 mt-1">
                    {alert.createdAt.toLocaleString()}
                  </p>
                </div>
                <div className="text-xs uppercase tracking-wider font-medium opacity-60">
                  {alert.type}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {alerts.length === 0 && (
        <div className="text-center py-12">
          <AlertTriangle size={48} className="mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400">No alerts at this time</p>
          <p className="text-sm text-gray-500 mt-1">All systems running normally</p>
        </div>
      )}
    </div>
  );
}