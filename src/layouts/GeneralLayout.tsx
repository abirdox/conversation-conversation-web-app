import React from 'react';
import LeftSideNavView from '../views/LeftSideNavView';
import RightSideNavView from '../views/RightSideNavView';
import ChatListView from '../views/ChatListView';
import ConversationView from '../views/ConversationView';
import CallInterfaceView from '../views/CallInterfaceView';
import { ThemeProvider } from '../context/ThemeContext';
import FullScreenModal from '../components/modal/FullScreenModal';
import ProfileView from '../views/ProfileView';
import NewConnectionView from '../views/NewConnectionView';
import RequestsView from '../views/RequestsView';
import ContactListView from '../views/ContactListView';
import { useGeneralLayout } from './useGeneralLayout.hooks';
import { useConversation } from '../features/conversation/useConversationFeature.hooks';

const GeneralLayout: React.FC = () => {

  const {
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
  } = useGeneralLayout();

  const {
    messages,
    newMessage,
    setNewMessage,
    handleSendMessage,
    emojiList,
    handleEmojiClick,
    showEmojiPicker,
    setShowEmojiPicker,
    emojiPickerRef,
    emojiWrapperRef,
    scrollRef,
    user,
  } = useConversation({ chatId: currentChatId, handleOpenCall })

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


            messages={messages}
            newMessage={newMessage}
            setNewMessage={setNewMessage}
            handleSendMessage={handleSendMessage}
            emojiList={emojiList}
            handleEmojiClick={handleEmojiClick}
            showEmojiPicker={showEmojiPicker}
            setShowEmojiPicker={setShowEmojiPicker}
            emojiPickerRef={emojiPickerRef}
            emojiWrapperRef={emojiWrapperRef}
            scrollRef={scrollRef}
            user={user}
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