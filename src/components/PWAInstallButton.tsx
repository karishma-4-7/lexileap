import React from 'react';
import { MonitorDown } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { canNativeInstall, isInstalled, promptInstall } = usePWAInstall();

  if (isInstalled || !canNativeInstall) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => void promptInstall()}
      className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-cyan-500/15 border border-cyan-400/50 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/25 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      title="Install LexiLeap as a desktop app"
    >
      <MonitorDown className="w-4 h-4 text-cyan-300" />
      <span>Install Desktop App</span>
    </button>
  );
};
