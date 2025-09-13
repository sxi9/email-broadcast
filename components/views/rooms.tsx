'use client';

import { Room, Device } from '@/types';
import { motion } from 'framer-motion';
import { Home, ChevronRight } from 'lucide-react';

interface RoomsProps {
  rooms: Room[];
  devices: Device[];
  onRoomSelect: (roomId: string) => void;
}

export function Rooms({ rooms, devices, onRoomSelect }: RoomsProps) {
  const getRoomDeviceStats = (room: Room) => {
    const roomDevices = devices.filter(d => room.deviceIds.includes(d.id));
    const onlineCount = roomDevices.filter(d => d.isOnline).length;
    return { total: roomDevices.length, online: onlineCount };
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Rooms</h1>
        <p className="text-gray-400">Manage devices by room</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => {
          const stats = getRoomDeviceStats(room);
          return (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onRoomSelect(room.id)}
              className="p-6 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-gray-600 cursor-pointer transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Home size={24} className="text-blue-400" />
                </div>
                <ChevronRight size={20} className="text-gray-400 group-hover:text-gray-300" />
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">{room.name}</h3>
              
              <div className="space-y-1 text-sm">
                <p className="text-gray-400">
                  {stats.total} device{stats.total !== 1 ? 's' : ''}
                </p>
                <p className="text-green-400">
                  {stats.online} online
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}