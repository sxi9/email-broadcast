'use client';

import { useState, useCallback } from 'react';
import { Device, Room, Alert, View, AppState } from '@/types';
import { mockDevices, mockRooms, mockAlerts, mockEnergyData } from '@/lib/mock-data';
import { Sidebar } from '@/components/sidebar';
import { TopBar } from '@/components/top-bar';
import { Dashboard } from '@/components/views/dashboard';
import { Rooms } from '@/components/views/rooms';
import { RoomDetail } from '@/components/views/room-detail';
import { Devices } from '@/components/views/devices';
import { Alerts } from '@/components/views/alerts';
import { Schedules } from '@/components/views/schedules';
import { Settings } from '@/components/views/settings';

export default function Home() {
  const [devices, setDevices] = useState<Device[]>(mockDevices);
  const [rooms] = useState<Room[]>(mockRooms);
  const [alerts] = useState<Alert[]>(mockAlerts);
  const [energyData] = useState(mockEnergyData);
  
  const [appState, setAppState] = useState<AppState>({
    currentView: 'dashboard',
    theme: 'dark',
    hubStatus: 'disconnected',
    isScanning: false,
  });

  const handleViewChange = useCallback((view: View) => {
    setAppState(prev => ({ ...prev, currentView: view, selectedRoomId: undefined }));
  }, []);

  const handleRoomSelect = useCallback((roomId: string) => {
    setAppState(prev => ({
      ...prev,
      currentView: 'room-detail',
      selectedRoomId: roomId,
    }));
  }, []);

  const handleDeviceToggle = useCallback((deviceId: string) => {
    setDevices(prev => prev.map(device =>
      device.id === deviceId ? { ...device, isOn: !device.isOn } : device
    ));
  }, []);

  const handleDeviceLevelChange = useCallback((deviceId: string, level: number) => {
    setDevices(prev => prev.map(device =>
      device.id === deviceId ? { ...device, level } : device
    ));
  }, []);

  const handleDeviceTemperatureChange = useCallback((deviceId: string, temperature: number) => {
    setDevices(prev => prev.map(device =>
      device.id === deviceId ? { ...device, temperature } : device
    ));
  }, []);

  const handleThemeToggle = useCallback(() => {
    setAppState(prev => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const handleThemeChange = useCallback((theme: 'light' | 'dark' | 'auto') => {
    setAppState(prev => ({ ...prev, theme }));
  }, []);

  const handleSceneChange = useCallback((scene: string) => {
    // Demo scene changes
    console.log('Scene changed to:', scene);
  }, []);

  const handleHubConnect = useCallback(() => {
    setAppState(prev => ({ ...prev, hubStatus: 'connecting' }));
    setTimeout(() => {
      setAppState(prev => ({ 
        ...prev, 
        hubStatus: Math.random() > 0.5 ? 'connected' : 'failed' 
      }));
    }, 2000);
  }, []);

  const handleScanDevices = useCallback(() => {
    setAppState(prev => ({ ...prev, isScanning: true }));
    setTimeout(() => {
      setAppState(prev => ({ ...prev, isScanning: false }));
    }, 3000);
  }, []);

  const handleRoomAllOn = useCallback(() => {
    if (!appState.selectedRoomId) return;
    const room = rooms.find(r => r.id === appState.selectedRoomId);
    if (!room) return;

    setDevices(prev => prev.map(device =>
      room.deviceIds.includes(device.id) && device.isOnline
        ? { ...device, isOn: true }
        : device
    ));
  }, [appState.selectedRoomId, rooms]);

  const handleRoomAllOff = useCallback(() => {
    if (!appState.selectedRoomId) return;
    const room = rooms.find(r => r.id === appState.selectedRoomId);
    if (!room) return;

    setDevices(prev => prev.map(device =>
      room.deviceIds.includes(device.id)
        ? { ...device, isOn: false }
        : device
    ));
  }, [appState.selectedRoomId, rooms]);

  const getCurrentRoom = () => {
    if (!appState.selectedRoomId) return null;
    return rooms.find(r => r.id === appState.selectedRoomId) || null;
  };

  const renderCurrentView = () => {
    switch (appState.currentView) {
      case 'dashboard':
        return (
          <Dashboard
            devices={devices}
            rooms={rooms}
            alerts={alerts}
            energyData={energyData}
            onDeviceToggle={handleDeviceToggle}
            onDeviceLevelChange={handleDeviceLevelChange}
            onDeviceTemperatureChange={handleDeviceTemperatureChange}
            onRoomSelect={handleRoomSelect}
          />
        );

      case 'rooms':
        return (
          <Rooms
            rooms={rooms}
            devices={devices}
            onRoomSelect={handleRoomSelect}
          />
        );

      case 'room-detail':
        const currentRoom = getCurrentRoom();
        if (!currentRoom) {
          handleViewChange('rooms');
          return null;
        }
        return (
          <RoomDetail
            room={currentRoom}
            devices={devices}
            onBack={() => handleViewChange('dashboard')}
            onDeviceToggle={handleDeviceToggle}
            onDeviceLevelChange={handleDeviceLevelChange}
            onDeviceTemperatureChange={handleDeviceTemperatureChange}
            onAllOn={handleRoomAllOn}
            onAllOff={handleRoomAllOff}
          />
        );

      case 'devices':
        return (
          <Devices
            devices={devices}
            onDeviceToggle={handleDeviceToggle}
            onDeviceLevelChange={handleDeviceLevelChange}
            onDeviceTemperatureChange={handleDeviceTemperatureChange}
          />
        );

      case 'alerts':
        return <Alerts alerts={alerts} />;

      case 'schedules':
        return <Schedules />;

      case 'settings':
        return (
          <Settings
            appState={appState}
            onHubConnect={handleHubConnect}
            onScanDevices={handleScanDevices}
            onThemeChange={handleThemeChange}
          />
        );

      default:
        return <Dashboard
          devices={devices}
          rooms={rooms}
          alerts={alerts}
          energyData={energyData}
          onDeviceToggle={handleDeviceToggle}
          onDeviceLevelChange={handleDeviceLevelChange}
          onDeviceTemperatureChange={handleDeviceTemperatureChange}
          onRoomSelect={handleRoomSelect}
        />;
    }
  };

  return (
    <div className={`min-h-screen ${appState.theme === 'dark' ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-950 text-white">
        <div className="flex">
          <Sidebar
            currentView={appState.currentView}
            onViewChange={handleViewChange}
          />
          
          <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
            <TopBar
              appState={appState}
              onThemeToggle={handleThemeToggle}
              onSceneChange={handleSceneChange}
            />
            
            <main className="flex-1 p-6 overflow-auto">
              {renderCurrentView()}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}