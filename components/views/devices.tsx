'use client';

import { Device } from '@/types';
import { DeviceCard } from '@/components/device-card';
import { motion } from 'framer-motion';
import { Lightbulb, Search } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

interface DevicesProps {
  devices: Device[];
  onDeviceToggle: (deviceId: string) => void;
  onDeviceLevelChange: (deviceId: string, level: number) => void;
  onDeviceTemperatureChange: (deviceId: string, temperature: number) => void;
}

export function Devices({
  devices,
  onDeviceToggle,
  onDeviceLevelChange,
  onDeviceTemperatureChange,
}: DevicesProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDevices = devices.filter(device =>
    device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    device.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Lightbulb size={24} />
            All Devices
          </h1>
          <p className="text-gray-400 mt-1">{devices.length} total devices</p>
        </div>

        <div className="relative w-64">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            type="text"
            placeholder="Search devices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-800/50 border-gray-700 focus:border-gray-600 text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredDevices.map((device) => (
          <DeviceCard
            key={device.id}
            device={device}
            onToggle={onDeviceToggle}
            onLevelChange={onDeviceLevelChange}
            onTemperatureChange={onDeviceTemperatureChange}
          />
        ))}
      </div>

      {filteredDevices.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">
            {searchQuery ? 'No devices found matching your search' : 'No devices available'}
          </p>
        </div>
      )}
    </div>
  );
}