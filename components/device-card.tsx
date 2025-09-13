'use client';

import { Device } from '@/types';
import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  Fan, 
  Wind, 
  Plug, 
  ToggleLeft, 
  Gauge,
  WifiOff,
  Power
} from 'lucide-react';
import { useState } from 'react';
import { Slider } from '@/components/ui/slider';

interface DeviceCardProps {
  device: Device;
  onToggle: (deviceId: string) => void;
  onLevelChange: (deviceId: string, level: number) => void;
  onTemperatureChange: (deviceId: string, temperature: number) => void;
}

const deviceIcons = {
  light: Lightbulb,
  fan: Fan,
  ac: Wind,
  plug: Plug,
  switch: ToggleLeft,
  sensor: Gauge,
};

export function DeviceCard({ device, onToggle, onLevelChange, onTemperatureChange }: DeviceCardProps) {
  const Icon = deviceIcons[device.type];
  const [localLevel, setLocalLevel] = useState(device.level || 0);
  const [localTemp, setLocalTemp] = useState(device.temperature || 20);

  const handleLevelChange = (values: number[]) => {
    const newLevel = values[0];
    setLocalLevel(newLevel);
    onLevelChange(device.id, newLevel);
  };

  const handleTempChange = (values: number[]) => {
    const newTemp = values[0];
    setLocalTemp(newTemp);
    onTemperatureChange(device.id, newTemp);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
        relative p-4 rounded-lg bg-gray-800/50 border border-gray-700/50 
        hover:border-gray-600 transition-all duration-300
        ${device.isOn ? 'shadow-lg shadow-green-500/20 ring-1 ring-green-500/30' : ''}
      `}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`
            p-2 rounded-lg 
            ${device.isOn ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'}
          `}>
            <Icon size={20} />
          </div>
          <div>
            <h3 className="font-medium text-white text-sm">{device.name}</h3>
            <p className="text-xs text-gray-400">{device.subtype}</p>
          </div>
        </div>
        {!device.isOnline && (
          <WifiOff size={16} className="text-red-400" />
        )}
      </div>

      <div className="space-y-3">
        {/* Status and Power */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => onToggle(device.id)}
              disabled={!device.isOnline}
              className={`
                flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium
                transition-colors ${device.isOnline ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}
                ${device.isOn 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : 'bg-gray-700 text-gray-300 border border-gray-600'
                }
              `}
            >
              <Power size={12} />
              {device.isOn ? 'On' : 'Off'}
            </motion.button>
          </div>
          {device.power !== undefined && (
            <span className="text-xs text-gray-400">{device.power}W</span>
          )}
        </div>

        {/* Level Control */}
        {device.level !== undefined && (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs text-gray-400">Brightness</label>
              <span className="text-xs text-gray-300">{localLevel}%</span>
            </div>
            <Slider
              value={[localLevel]}
              onValueChange={handleLevelChange}
              max={100}
              step={1}
              disabled={!device.isOnline}
              className="w-full"
            />
          </div>
        )}

        {/* Temperature Control */}
        {device.temperature !== undefined && (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs text-gray-400">Temperature</label>
              <span className="text-xs text-gray-300">{localTemp}°C</span>
            </div>
            <Slider
              value={[localTemp]}
              onValueChange={handleTempChange}
              min={16}
              max={30}
              step={1}
              disabled={!device.isOnline}
              className="w-full"
            />
          </div>
        )}

        {/* Status */}
        <div className="pt-2 border-t border-gray-700/50">
          <p className="text-xs text-gray-400">
            Status: <span className={device.isOnline ? 'text-green-400' : 'text-red-400'}>
              {device.isOnline ? 'Online' : 'Offline'}
            </span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}