'use client';

import { AppState } from '@/types';
import { motion } from 'framer-motion';
import { 
  Wifi, 
  Scan, 
  Lightbulb, 
  Plug, 
  Wind,
  Settings as SettingsIcon,
  Monitor,
  Bell,
  Info
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SettingsProps {
  appState: AppState;
  onHubConnect: () => void;
  onScanDevices: () => void;
  onThemeChange: (theme: 'light' | 'dark' | 'auto') => void;
}

export function Settings({ appState, onHubConnect, onScanDevices, onThemeChange }: SettingsProps) {
  const getHubStatusColor = () => {
    switch (appState.hubStatus) {
      case 'connected': return 'text-green-400';
      case 'connecting': return 'text-yellow-400';
      case 'failed': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getHubStatusText = () => {
    switch (appState.hubStatus) {
      case 'connected': return 'Connected';
      case 'connecting': return 'Connecting...';
      case 'failed': return 'Connection Failed';
      default: return 'Disconnected';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <SettingsIcon size={24} />
          Settings
        </h1>
        <p className="text-gray-400 mt-1">Configure your HomeFlow system</p>
      </div>

      {/* Demo Notice */}
      <div className="p-4 bg-purple-900/20 border border-purple-700/50 rounded-lg">
        <div className="flex items-start gap-3">
          <Info size={20} className="text-purple-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-purple-300 mb-1">Demo Mode Active</h3>
            <p className="text-sm text-purple-300/80">
              This is a demonstration interface. All settings are simulated and don't affect real devices.
            </p>
          </div>
        </div>
      </div>

      {/* Hub Connection */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Wifi size={20} />
          Hub Connection
        </h2>
        <div className="p-6 bg-gray-800/50 rounded-lg border border-gray-700/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                IP Address
              </label>
              <Input
                defaultValue="192.168.1.100"
                className="bg-gray-800/50 border-gray-700 focus:border-gray-600 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Port
              </label>
              <Input
                defaultValue="8080"
                className="bg-gray-800/50 border-gray-700 focus:border-gray-600 text-white"
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                appState.hubStatus === 'connected' ? 'bg-green-400' :
                appState.hubStatus === 'connecting' ? 'bg-yellow-400 animate-pulse' :
                appState.hubStatus === 'failed' ? 'bg-red-400' : 'bg-gray-400'
              }`} />
              <span className={`text-sm ${getHubStatusColor()}`}>
                {getHubStatusText()}
              </span>
            </div>
            
            <Button
              onClick={onHubConnect}
              disabled={appState.hubStatus === 'connecting'}
              className="bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30"
            >
              {appState.hubStatus === 'connecting' ? 'Connecting...' : 'Test Connection'}
            </Button>
          </div>
        </div>
      </section>

      {/* Device Management */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Scan size={20} />
          Device Management
        </h2>
        <div className="p-6 bg-gray-800/50 rounded-lg border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-medium text-white">Scan for New Devices</h3>
              <p className="text-sm text-gray-400">Discover compatible smart home devices on your network</p>
            </div>
            <Button
              onClick={onScanDevices}
              disabled={appState.isScanning}
              className="bg-green-600/20 hover:bg-green-600/30 text-green-400 border border-green-500/30"
            >
              {appState.isScanning ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="mr-2"
                  >
                    <Scan size={16} />
                  </motion.div>
                  Scanning...
                </>
              ) : (
                'Scan Network'
              )}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Lightbulb, label: 'Smart Light', type: 'light' },
              { icon: Plug, label: 'Smart Plug', type: 'plug' },
              { icon: Wind, label: 'Thermostat', type: 'thermostat' },
            ].map((device) => (
              <div
                key={device.type}
                className="p-4 bg-gray-800/30 rounded-lg border border-gray-700/50 opacity-50"
              >
                <device.icon size={24} className="text-gray-500 mb-2" />
                <h4 className="font-medium text-gray-500">{device.label}</h4>
                <p className="text-xs text-gray-600 mt-1">Coming soon</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* General Settings */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Monitor size={20} />
          General
        </h2>
        <div className="p-6 bg-gray-800/50 rounded-lg border border-gray-700/50 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-white">Theme</h3>
              <p className="text-sm text-gray-400">Choose your preferred color scheme</p>
            </div>
            <Select value={appState.theme} onValueChange={onThemeChange}>
              <SelectTrigger className="w-32 bg-gray-800/50 border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="auto">Auto</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-white">Auto-refresh</h3>
              <p className="text-sm text-gray-400">Automatically update device status</p>
            </div>
            <Select defaultValue="30">
              <SelectTrigger className="w-32 bg-gray-800/50 border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="off">Off</SelectItem>
                <SelectItem value="10">10s</SelectItem>
                <SelectItem value="30">30s</SelectItem>
                <SelectItem value="60">1min</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-white">Notifications</h3>
              <p className="text-sm text-gray-400">Receive system alerts and updates</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </section>
    </div>
  );
}