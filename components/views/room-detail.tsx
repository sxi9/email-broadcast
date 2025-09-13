'use client';

import { Room, Device } from '@/types';
import { DeviceCard } from '@/components/device-card';
import { motion } from 'framer-motion';
import { ChevronLeft, Power, Plus } from 'lucide-react';

interface RoomDetailProps {
  room: Room;
  devices: Device[];
  onBack: () => void;
  onDeviceToggle: (deviceId: string) => void;
  onDeviceLevelChange: (deviceId: string, level: number) => void;
  onDeviceTemperatureChange: (deviceId: string, temperature: number) => void;
  onAllOn: () => void;
  onAllOff: () => void;
}

export function RoomDetail({
  room,
  devices,
  onBack,
  onDeviceToggle,
  onDeviceLevelChange,
  onDeviceTemperatureChange,
  onAllOn,
  onAllOff,
}: RoomDetailProps) {
  const roomDevices = devices.filter(d => room.deviceIds.includes(d.id));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
            Back to Dashboard
          </motion.button>
        </div>
        
        <div className="flex items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onAllOn}
            className="px-4 py-2 bg-green-600/20 hover:bg-green-600/30 text-green-400 rounded-lg border border-green-500/30 transition-colors"
          >
            All On
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onAllOff}
            className="px-4 py-2 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 rounded-lg border border-gray-600 transition-colors"
          >
            All Off
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg border border-blue-500/30 transition-colors flex items-center gap-2"
          >
            <Plus size={16} />
            Add Device
          </motion.button>
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-white">{room.name}</h1>
        <p className="text-gray-400">{roomDevices.length} device{roomDevices.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Devices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {roomDevices.map((device) => (
          <DeviceCard
            key={device.id}
            device={device}
            onToggle={onDeviceToggle}
            onLevelChange={onDeviceLevelChange}
            onTemperatureChange={onDeviceTemperatureChange}
          />
        ))}
      </div>

      {roomDevices.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">No devices in this room yet</p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg border border-blue-500/30 transition-colors"
          >
            Add First Device
          </motion.button>
        </div>
      )}
    </div>
  );
}