import React from 'react';
import CallInterfaceFeature from '../features/callInterface/CallInterfaceFeature';
import { Minimize2, Maximize2, X, ChevronDown } from 'lucide-react';

interface CallInterfaceViewProps {
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  isFullscreen: boolean;
}

const CallInterfaceView: React.FC<CallInterfaceViewProps> = ({
  onClose,
  onMinimize,
  onMaximize,
  isFullscreen
}) => {
  return (
    <div className="h-full w-full bg-gray-900 flex flex-col rounded-lg overflow-hidden">
      <div className="py-3 px-4 flex items-center justify-between bg-gray-800/50 backdrop-blur-sm z-10 absolute top-0 left-0 right-0">
        <div className="flex items-center">
          <div className="bg-green-500/20 text-green-500 px-2 py-1 rounded text-xs font-medium flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
            Live
          </div>
          <p className="ml-3 text-white font-medium">Call with Emma Wilson</p>
        </div>
        <div className="flex items-center space-x-1">
          {!isFullscreen ? (
            <button 
              onClick={onMaximize}
              className="p-1.5 rounded-full text-gray-300 hover:bg-gray-700/50 hover:text-white transition-all duration-200"
            >
              <Maximize2 size={16} />
            </button>
          ) : (
            <button 
              onClick={onMinimize}
              className="p-1.5 rounded-full text-gray-300 hover:bg-gray-700/50 hover:text-white transition-all duration-200"
            >
              <Minimize2 size={16} />
            </button>
          )}
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-300 hover:bg-gray-700/50 hover:text-white transition-all duration-200"
          >
            <X size={16} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden relative">
        <CallInterfaceFeature />
      </div>
    </div>
  );
};

export default CallInterfaceView;