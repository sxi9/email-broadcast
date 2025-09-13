'use client';

import { Device, Room, Alert } from '@/types';
import { DeviceCard } from '@/components/device-card';
import { EnergyChart } from '@/components/energy-chart';
import { motion } from 'framer-motion';
import { ChevronRight, Home, Zap, AlertTriangle } from 'lucide-react';

interface DashboardProps {
  devices: Device[];
  rooms: Room[];
  alerts: Alert[];
  energyData: Array<{ hour: number; energy: number }>;
  onDeviceToggle: (deviceId: string) => void;
  onDeviceLevelChange: (deviceId: string, level: number) => void;
  onDeviceTemperatureChange: (deviceId: string, temperature: number) => void;
  onRoomSelect: (roomId: string) => void;
}

export function Dashboard({
  devices,
  rooms,
  alerts,
  energyData,
  onDeviceToggle,
  onDeviceLevelChange,
  onDeviceTemperatureChange,
  onRoomSelect,
}: DashboardProps) {
  const favoriteDevices = devices.filter(d => d.isFavorite);

  const getRoomDeviceStats = (room: Room) => {
    const roomDevices = devices.filter(d => room.deviceIds.includes(d.id));
    const onlineCount = roomDevices.filter(d => d.isOnline).length;
    return { total: roomDevices.length, online: onlineCount };
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white">Welcome to HomeFlow</h1>
        <p className="text-gray-400">UI Showcase — Interactive demo with mock data</p>
      </div>

      {/* Rooms Carousel */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Home size={20} />
          Rooms
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {rooms.map((room) => {
            const stats = getRoomDeviceStats(room);
            return (
              <motion.div
                key={room.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onRoomSelect(room.id)}
                className="flex-shrink-0 w-64 p-4 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-gray-600 cursor-pointer transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-white">{room.name}</h3>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-gray-300" />
                </div>
                <div className="space-y-1 text-sm text-gray-400">
                  <p>{stats.total} devices</p>
                  <p className="text-green-400">{stats.online} online</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Favorites */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Favorites</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {favoriteDevices.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              onToggle={onDeviceToggle}
              onLevelChange={onDeviceLevelChange}
              onTemperatureChange={onDeviceTemperatureChange}
            />
          ))}
        </div>
      </section>

      {/* Energy & Alerts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Energy Chart */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <Zap size={20} />
            Energy (Today)
          </h2>
          <div className="p-6 bg-gray-800/50 rounded-lg border border-gray-700/50">
            <EnergyChart data={energyData} />
          </div>
        </section>

        {/* Recent Alerts */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <AlertTriangle size={20} />
            Recent Alerts
          </h2>
          <div className="space-y-2">
            {alerts.slice(0, 3).map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`
                  p-4 rounded-lg border
                  ${alert.type === 'error' ? 'bg-red-900/20 border-red-700/50 text-red-300' :
                    alert.type === 'warning' ? 'bg-yellow-900/20 border-yellow-700/50 text-yellow-300' :
                    'bg-blue-900/20 border-blue-700/50 text-blue-300'
                  }
                `}
              >
                <p className="text-sm">{alert.message}</p>
                <p className="text-xs opacity-70 mt-1">
                  {alert.createdAt.toLocaleString()}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}