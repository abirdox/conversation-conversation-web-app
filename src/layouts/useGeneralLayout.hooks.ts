

import { useState, useEffect } from 'react';
import { NavType } from '../utils/types';
import { PlatformUser } from '../features/requests/RequestsFeature';

export const useGeneralLayout = () => {
  // Screen size state
  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth >= 1024);
  const [isMediumScreen, setIsMediumScreen] = useState(window.innerWidth >= 768 && window.innerWidth < 1024);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);

  // View visibility states
  const [showLeftNav, setShowLeftNav] = useState(isWideScreen);
  const [showConversation, setShowConversation] = useState(isWideScreen);
  const [showRightNav, setShowRightNav] = useState(false);
  const [showCallInterface, setShowCallInterface] = useState(false);
  const [isCallMinimized, setIsCallMinimized] = useState(false);
  const [isCallFullscreen, setIsCallFullscreen] = useState(false);

  // Chat Navigation
  const [activeNav, setActiveNav] = useState<NavType>('messages')
  const [currentChatId, setCurrentChatId] = useState<string>("")
  const [currentChatProfile, setCurrentChatProfile] = useState<PlatformUser>()

  // Modal
  const [open, setOpen] = useState(false);
  const [modalView, setModalView] = useState('');

  // Call Status
  const [incomingCallId, setIncomingCallId] = useState<string>("");
  const [outgoingCallId, setOutgoingCallId] = useState<string>("");
  const [currentCallId, setCurrentCallId] = useState<string>("");

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const newIsWideScreen = width >= 1024;
      const newIsMediumScreen = width >= 768 && width < 1024;
      const newIsSmallScreen = width < 768;

      setIsWideScreen(newIsWideScreen);
      setIsMediumScreen(newIsMediumScreen);
      setIsSmallScreen(newIsSmallScreen);

      // Adjust view visibility based on screen size
      if (newIsWideScreen !== isWideScreen) {
        setShowLeftNav(newIsWideScreen);
        setShowConversation(newIsWideScreen);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isWideScreen, isMediumScreen, isSmallScreen]);

  const handleModalOpen = (view: string) => {
    if (view == 'update_password') {
      const appUrl = window.location.origin;
      const from = btoa(appUrl);
      const redirectURL = `${import.meta.env.VITE_AUTH_APP}/update-password?from=${from}`;
      window.open(redirectURL, '_blank');
      return;
    }
    setOpen(true)
    setModalView(view)
  }

  const handleModalClose = () => {
    setOpen(false)
    setModalView('')
  }

  // Handle call interface
  const handleOpenCall = (type: 'audio' | 'video', direction: 'incoming' | 'outgoing' | '' = 'outgoing') => {
    setShowCallInterface(true);
    setIsCallMinimized(false);
    setIsCallFullscreen(isSmallScreen);
    if (direction == 'incoming') setIncomingCallId("John Doe")
    else if (direction == 'outgoing') setOutgoingCallId("John Doe")
    // Hide other views on small screen or when fullscreen
    if (isSmallScreen || isCallFullscreen) {
      setShowLeftNav(false);
      setShowRightNav(false);
    }
  };

  const handleCloseCall = () => {
    setShowCallInterface(false);
    setIsCallMinimized(false);
    setIsCallFullscreen(false);
    setIncomingCallId("")
    setOutgoingCallId("")
    setCurrentCallId("")

    // Restore views based on screen size
    setShowLeftNav(isWideScreen);
    setShowConversation(true);
  };

  const handleMinimizeCall = () => {
    setIsCallMinimized(true);
    setIsCallFullscreen(false);

    // Restore views based on screen size
    setShowLeftNav(isWideScreen);
    setShowConversation(true);
  };

  const handleMaximizeCall = () => {
    setIsCallMinimized(false);
    setIsCallFullscreen(true);
    setShowLeftNav(false);
    setShowRightNav(false);
  };

  const handleRestoreCall = () => {
    setIsCallMinimized(false);
    setIsCallFullscreen(false);

    // Adjust other views based on screen size
    if (isSmallScreen) {
      setShowLeftNav(false);
      setShowRightNav(false);
    } else {
      setShowLeftNav(isWideScreen);
    }
  };

  return {
    // states
    isWideScreen, isMediumScreen, isSmallScreen,
    showLeftNav, showConversation, showRightNav, showCallInterface,
    isCallMinimized, isCallFullscreen,
    activeNav, currentChatId, currentChatProfile,
    open, modalView,
    incomingCallId, outgoingCallId, currentCallId,
    // setters
    setIncomingCallId, setOutgoingCallId, setCurrentCallId,
    setShowLeftNav, setShowConversation, setShowRightNav,
    setActiveNav, setCurrentChatId, setCurrentChatProfile,

    // handlers
    handleModalOpen, handleModalClose,
    handleOpenCall, handleCloseCall,
    handleMinimizeCall, handleMaximizeCall, handleRestoreCall,
  };
};
