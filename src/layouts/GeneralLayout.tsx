import React, { useState, useEffect } from 'react';
import LeftSideNavView from '../views/LeftSideNavView';
import RightSideNavView from '../views/RightSideNavView';
import ChatListView from '../views/ChatListView';
import ConversationView from '../views/ConversationView';
import CallInterfaceView from '../views/CallInterfaceView';
import { ThemeProvider } from '../context/ThemeContext';
import { NavType } from '../utils/types';
import FullScreenModal from '../components/modal/FullScreenModal';
import ProfileView from '../views/ProfileView';
import NewConnectionView from '../views/NewConnectionView';
import RequestsView from '../views/RequestsView';
import ContactListView from '../views/ContactListView';
import { PlatformUser } from '../features/requests/RequestsFeature';

const GeneralLayout: React.FC = () => {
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
  const handleOpenCall = (type: 'audio' | 'video') => {
    setShowCallInterface(true);
    setIsCallMinimized(false);
    setIsCallFullscreen(isSmallScreen);
    if (type == "audio") setIncomingCallId("John Doe")
    else setOutgoingCallId("John DOe")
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

  return (
    <ThemeProvider>
      <div className="flex h-full w-full overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300">
        {/* Left Side Navigation */}
        {showLeftNav && (
          <div
            className="fixed md:relative z-30 h-full transition-all duration-300 ease-in-out"
            style={{ width: isWideScreen ? '280px' : '240px' }}
          >
            <LeftSideNavView
              handleModalOpen={handleModalOpen}
              onClose={() => setShowLeftNav(false)}
              activeNav={activeNav} setActiveNav={setActiveNav}
            />
          </div>
        )}

        {/* Chat List View */}
        <div
          className={`relative h-full transition-all duration-300 ease-in-out py-1 ${isCallFullscreen ? 'hidden' :
            showLeftNav && !isSmallScreen ? 'ml-0' : 'ml-0'
            } ${showConversation && !isSmallScreen ? 'flex-1' : 'flex-1'
            }`}
          style={{
            display: (isCallFullscreen && isSmallScreen) ? 'none' : 'block',
            width: showConversation && !isSmallScreen
              ? isWideScreen
                ? 'calc(33% - 94px)'
                : showLeftNav
                  ? 'calc(50% - 120px)'
                  : '50%'
              : '100%'
          }}
        >
          {activeNav == 'contacts' ?
            <ContactListView
              handleModalOpen={handleModalOpen}
              onToggleLeftNav={() => setShowLeftNav(!showLeftNav)}
              onOpenConversation={() => setShowConversation(true)}
              isLeftNavOpen={showLeftNav}
              activeNav={activeNav}
              currentChatId={currentChatId}
              setCurrentChatId={setCurrentChatId}
              setCurrentChatProfile={setCurrentChatProfile}
            />
            :
            <ChatListView
              handleModalOpen={handleModalOpen}
              onToggleLeftNav={() => setShowLeftNav(!showLeftNav)}
              onOpenConversation={() => setShowConversation(true)}
              isLeftNavOpen={showLeftNav}
              activeNav={activeNav}
              currentChatId={currentChatId}
              setCurrentChatId={setCurrentChatId}
              setCurrentChatProfile={setCurrentChatProfile}
            />
          }
        </div>

        {/* Conversation View */}
        <div
          className={`${isSmallScreen ? 'fixed' : 'relative'} h-full transition-all duration-300 ease-in-out ${showConversation ?
            isSmallScreen ? 'fixed inset-0 z-20' : 'flex-1'
            : 'hidden'
            } ${isCallFullscreen ? 'hidden' : ''
            }`}
          style={{
            width: showConversation && !isSmallScreen
              ? showRightNav && isWideScreen
                ? 'calc(33% - 94px)'
                : isWideScreen
                  ? '66%'
                  : showLeftNav
                    ? 'calc(50% - 120px)'
                    : '50%'
              : '100%'
          }}
        >
          <ConversationView
            // onBack={() => isSmallScreen && setShowConversation(false)}
            onBack={() => setShowConversation(false)}
            onToggleRightNav={() => setShowRightNav(!showRightNav)}
            onStartCall={handleOpenCall}
            isSmallScreen={isSmallScreen}
            isRightNavOpen={showRightNav}
            currentChatId={currentChatId}
            currentChatProfile={currentChatProfile}
            setCurrentChatId={setCurrentChatId}
          />
        </div>

        {/* Right Side Navigation */}
        {showRightNav && (
          <div
            className={`fixed md:relative right-0 h-full transition-all duration-300 ease-in-out z-20 ${isCallFullscreen || showCallInterface && isSmallScreen ? 'hidden' : ''
              }`}
            style={{ width: '280px' }}
          >
            <RightSideNavView onClose={() => setShowRightNav(false)} />
          </div>
        )}

        {/* Call Interface */}
        {showCallInterface && !isCallMinimized && (
          <div
            className={`transition-all duration-300 ease-in-out ${isCallFullscreen
              ? 'fixed inset-0 z-50'
              : isSmallScreen
                ? 'fixed inset-0 z-40'
                : 'fixed z-40 shadow-2xl rounded-lg'
              }`}
            style={
              !isCallFullscreen && !isSmallScreen
                ? {
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '600px',
                  height: '400px'
                }
                : {}
            }
          >

            <CallInterfaceView
              incomingCallId={incomingCallId}
              setIncomingCallId={setIncomingCallId}
              outgoingCallId={outgoingCallId}
              setOutgoingCallId={setOutgoingCallId}
              currentCallId={currentCallId}
              setCurrentCallId={setCurrentCallId}
              onClose={handleCloseCall}
              onMinimize={handleMinimizeCall}
              onMaximize={handleMaximizeCall}
              isFullscreen={isCallFullscreen}
            />
          </div>
        )}

        {/* Minimized Call Button */}
        {isCallMinimized && (
          <div
            onClick={handleRestoreCall}
            className="fixed bottom-6 left-6 z-50 w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-lg cursor-pointer hover:bg-blue-600 transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
          </div>
        )}

        {/* Overlay for small screens when left nav is open */}
        {showLeftNav && isSmallScreen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-20"
            onClick={() => setShowLeftNav(false)}
          />
        )}

        {/* Overlay for small screens when right nav is open */}
        {showRightNav && isSmallScreen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-10"
            onClick={() => setShowRightNav(false)}
          />
        )}
      </div>

      <FullScreenModal isOpen={open} onClose={() => handleModalClose()}>
        {modalView == 'new' && <NewConnectionView />}
        {modalView == 'profile' && <ProfileView />}
        {modalView == 'requests' && <RequestsView />}
      </FullScreenModal>

    </ThemeProvider>
  );
};

export default GeneralLayout;