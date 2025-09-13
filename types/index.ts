export interface Device {
  id: string;
  name: string;
  type: 'light' | 'fan' | 'ac' | 'plug' | 'switch' | 'sensor';
  subtype?: string;
  roomId: string;
  isOn: boolean;
  isOnline: boolean;
  power?: number;
  level?: number;
  temperature?: number;
  isFavorite?: boolean;
}

export interface Room {
  id: string;
  name: string;
  deviceIds: string[];
}

export interface Alert {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'error';
  createdAt: Date;
}

export type View = 'dashboard' | 'rooms' | 'room-detail' | 'devices' | 'alerts' | 'schedules' | 'settings';

export interface AppState {
  currentView: View;
  selectedRoomId?: string;
  theme: 'light' | 'dark' | 'auto';
  hubStatus: 'disconnected' | 'connecting' | 'connected' | 'failed';
  isScanning: boolean;
}