import React from 'react';
import { Mic, Video, PhoneOff, VideoOff, MicOff, UserPlus, MonitorSmartphone, Share2 } from 'lucide-react';

interface CallInterfaceFeatureProps {
  onClose: () => void
}

const CallInterfaceFeature: React.FC<CallInterfaceFeatureProps> = (props: CallInterfaceFeatureProps) => {

  const { onClose } = props

  return (
    <div className="h-full flex flex-col items-center justify-center">
      {/* Main video area */}
      <div className="relative w-full h-full bg-gray-900 flex items-center justify-center">
        {/* Remote video */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://randomuser.me/api/portraits/women/44.jpg)', filter: 'blur(2px)' }}></div>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-10 flex flex-col items-center">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Emma Wilson"
            className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white mb-4"
          />
          <h3 className="text-white text-2xl font-bold mb-2">Emma Wilson</h3>
          <p className="text-gray-300 text-lg mb-4">00:03:24</p>
          <p className="text-gray-400 text-sm">Video call in progress</p>
        </div>

        {/* Self view */}
        <div className="absolute bottom-16 right-4 w-32 h-48 bg-gray-800 rounded-lg overflow-hidden shadow-lg border border-gray-700">
          <div className="h-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(https://randomuser.me/api/portraits/men/32.jpg)' }}></div>
          <div className="absolute bottom-2 right-2">
            <button className="p-1 bg-gray-900/70 rounded-full">
              <MicOff size={14} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Call controls */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center space-x-3">
          <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full text-white transition-colors duration-200">
            <MicOff size={20} />
          </button>
          <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full text-white transition-colors duration-200">
            <Video size={20} />
          </button>
          <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full text-white transition-colors duration-200">
            <Share2 size={20} />
          </button>
          <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full text-white transition-colors duration-200">
            <UserPlus size={20} />
          </button>
          <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full text-white transition-colors duration-200">
            <MonitorSmartphone size={20} />
          </button>
          <button onClick={onClose} className="p-3 bg-red-600 hover:bg-red-700 rounded-full text-white transition-colors duration-200">
            <PhoneOff size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallInterfaceFeature;