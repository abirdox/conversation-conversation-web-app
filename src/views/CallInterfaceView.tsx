import React, { useEffect, useRef } from 'react';
import CallInterfaceFeature from '../features/callInterface/CallInterfaceFeature';
import { Minimize2, Maximize2, X, ChevronDown, Phone, PhoneOff } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface CallInterfaceViewProps {
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  isFullscreen: boolean;
  setIncomingCallId: React.Dispatch<React.SetStateAction<string>>;
  incomingCallId: string;
  setOutgoingCallId: React.Dispatch<React.SetStateAction<string>>;
  outgoingCallId: string;
  setCurrentCallId: React.Dispatch<React.SetStateAction<string>>;
  currentCallId: string;
}

const CallInterfaceView: React.FC<CallInterfaceViewProps> = ({
  onClose,
  onMinimize,
  onMaximize,
  isFullscreen,
  incomingCallId,
  setIncomingCallId,
  outgoingCallId,
  setOutgoingCallId,
  currentCallId,
  setCurrentCallId
}) => {


  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);


  useEffect(() => {

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (incomingCallId) {
      audioRef.current = new Audio('/incoming_call.mp3');

      audioRef.current.loop = true;
      audioRef.current.play().catch(console.error);

      return () => {
        audioRef.current?.pause();
        audioRef.current = null;
      };

    }
     else if (outgoingCallId) {
      audioRef.current = new Audio('/outgoing_call.mp3');

      const playWithDelay = () => {
        if (!audioRef.current) return;

        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(console.error);

        audioRef.current.onended = () => {
          setTimeout(() => {
            playWithDelay(); // Play again after 2-second delay
          }, 2000);
        };
      };

      playWithDelay();

      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.onended = null;
          audioRef.current = null;
        }
      };
    }

    else if (currentCallId) {

      audioRef.current = new Audio('/on_call.mp3');

      audioRef.current.loop = true;
      audioRef.current.play().catch(console.error);

      return () => {
        audioRef.current?.pause();
        audioRef.current = null;
      };
    }

  }, [incomingCallId, outgoingCallId, currentCallId])

  let callerImageUrl = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  let calleeImageUrl = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

  const { theme } = useTheme();
  const isRomantic = theme === 'romantic';

  if (incomingCallId) return (
    <div
      className={`h-full w-full flex flex-col items-center justify-center rounded-lg p-6
        ${isRomantic
          ? 'bg-[var(--romantic-dark)] text-[var(--romantic-light)]'
          : 'bg-white text-gray-900 dark:bg-gray-900 dark:text-white'
        }`}
    >
      <h2 className="text-xl font-semibold mb-2">Incoming Call</h2>

      {callerImageUrl && (
        <img
          src={callerImageUrl}
          alt="Caller"
          className="w-24 h-24 rounded-full mb-4 border-4 border-white dark:border-gray-700 object-cover"
        />
      )}

      <p className="text-lg mb-6">From: {incomingCallId}</p>

      <div className="flex space-x-6">
        <button
          onClick={() => {
            setCurrentCallId(incomingCallId);
            setIncomingCallId('');
          }}
          className={`flex items-center space-x-2 px-5 py-2 rounded-lg transition
            ${isRomantic
              ? 'bg-[var(--romantic-primary)] hover:bg-[var(--romantic-accent)] text-white'
              : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
        >
          <Phone size={18} />
          <span>Accept</span>
        </button>

        <button
          onClick={onClose}
          className={`flex items-center space-x-2 px-5 py-2 rounded-lg transition
            ${isRomantic
              ? 'bg-[var(--romantic-accent)] hover:bg-[var(--romantic-dark)] text-white'
              : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
        >
          <PhoneOff size={18} />
          <span>Reject</span>
        </button>
      </div>
    </div>
  )

  else if (outgoingCallId) return (<div
    className={`h-full w-full flex flex-col items-center justify-center rounded-lg p-6
        ${isRomantic
        ? 'bg-[var(--romantic-dark)] text-[var(--romantic-light)]'
        : 'bg-white text-gray-900 dark:bg-gray-900 dark:text-white'
      }`}
  >
    <h2 className="text-xl font-semibold mb-2">Calling...</h2>

    {calleeImageUrl && (
      <img
        src={calleeImageUrl}
        alt="Callee"
        className="w-24 h-24 rounded-full mb-4 border-4 border-white dark:border-gray-700 object-cover"
      />
    )}

    <p className="text-lg mb-6">To: {outgoingCallId}</p>

    <button
      onClick={onClose}
      className={`flex items-center space-x-2 px-5 py-2 rounded-lg transition
          ${isRomantic
          ? 'bg-[var(--romantic-accent)] hover:bg-[var(--romantic-dark)] text-white'
          : 'bg-red-600 hover:bg-red-700 text-white'
        }`}
    >
      <PhoneOff size={18} />
      <span>Cancel</span>
    </button>
  </div>
  )

  else if (currentCallId) return (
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
        <CallInterfaceFeature
          onClose={onClose} />
      </div>
    </div>
  );
};

export default CallInterfaceView;