import { Device, Room, Alert } from '@/types';

export const mockDevices: Device[] = [
  {
    id: 'light-1',
    name: 'Living Room Lights',
    type: 'light',
    subtype: 'Smart LED',
    roomId: 'living-room',
    isOn: true,
    isOnline: true,
    power: 12,
    level: 85,
    isFavorite: true,
  },
  {
    id: 'light-2',
    name: 'Bedroom Lamp',
    type: 'light',
    subtype: 'Smart Bulb',
    roomId: 'bedroom',
    isOn: false,
    isOnline: true,
    power: 0,
    level: 60,
    isFavorite: true,
  },
  {
    id: 'ac-1',
    name: 'Main AC Unit',
    type: 'ac',
    subtype: 'Central Air',
    roomId: 'living-room',
    isOn: true,
    isOnline: true,
    power: 1200,
    temperature: 22,
    isFavorite: false,
  },
  {
    id: 'fan-1',
    name: 'Ceiling Fan',
    type: 'fan',
    subtype: 'Smart Fan',
    roomId: 'bedroom',
    isOn: false,
    isOnline: true,
    power: 0,
    level: 40,
    isFavorite: true,
  },
  {
    id: 'plug-1',
    name: 'Coffee Maker',
    type: 'plug',
    subtype: 'Smart Outlet',
    roomId: 'kitchen',
    isOn: true,
    isOnline: true,
    power: 800,
    isFavorite: false,
  },
  {
    id: 'sensor-1',
    name: 'Door Sensor',
    type: 'sensor',
    subtype: 'Motion',
    roomId: 'kitchen',
    isOn: true,
    isOnline: false,
    isFavorite: false,
  },
  {
    id: 'light-3',
    name: 'Kitchen Lights',
    type: 'light',
    subtype: 'Under Cabinet',
    roomId: 'kitchen',
    isOn: true,
    isOnline: true,
    power: 24,
    level: 100,
    isFavorite: true,
  },
  {
    id: 'switch-1',
    name: 'Bathroom Fan',
    type: 'switch',
    subtype: 'Exhaust',
    roomId: 'bathroom',
    isOn: false,
    isOnline: true,
    power: 0,
    isFavorite: false,
  },
];

export const mockRooms: Room[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    deviceIds: ['light-1', 'ac-1'],
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    deviceIds: ['light-2', 'fan-1'],
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    deviceIds: ['plug-1', 'sensor-1', 'light-3'],
  },
  {
    id: 'bathroom',
    name: 'Bathroom',
    deviceIds: ['switch-1'],
  },
];

export const mockAlerts: Alert[] = [
  {
    id: 'alert-1',
    message: 'Door Sensor offline - check connection',
    type: 'warning',
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
  },
  {
    id: 'alert-2',
    message: 'Energy usage 15% higher than usual',
    type: 'info',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
  },
  {
    id: 'alert-3',
    message: 'Scheduled backup completed successfully',
    type: 'info',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
  },
];

export const mockEnergyData = Array.from({ length: 24 }, (_, i) => ({
  hour: i,
  energy: Math.floor(Math.random() * 50) + 20 + (i > 6 && i < 22 ? 20 : 0),
}));