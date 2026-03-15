import React from 'react'
import BorderAnimatedContainer from '../components/BorderAnimatedContainer';
import { useChatStore } from '../store/useChatStore';
import ProfileHeader from '../components/ProfileHeader';
import ActiveTabSwitch from '../components/ActiveTabSwitch';
import ChatsList from '../components/ChatsList';
import ContactsList from '../components/ContactsList';
import ChatContainer from '../components/ChatContainer';
import NoConversationPlaceholder from '../components/NoConversationPlaceholder';

const ChatPage: React.FC = () => {
    const { activeTab, selectedUser } = useChatStore()
    return (
        <div className='relative w-full max-w-6xl h-dvh md:h-[800px]'>
            <BorderAnimatedContainer>
                {/* LEFT SIDE — full width on mobile when no chat open, w-80 on md+ */}
                <div className={`flex flex-col bg-slate-800/50 backdrop-blur-sm w-full md:w-80 ${selectedUser ? 'hidden md:flex' : ''}`}>
                    <ProfileHeader />
                    <ActiveTabSwitch />

                    <div className='flex-1 overflow-y-auto p-3 md:p-4 space-y-2'>
                        {activeTab === 'chats' ? <ChatsList /> : <ContactsList />}
                    </div>
                </div>

                {/* RIGHT SIDE — full width on mobile when chat open, flex-1 on md+ */}
                <div className={`flex-1 flex-col bg-slate-900/50 ${selectedUser ? 'flex' : 'hidden md:flex'}`}>
                    {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
                </div>
            </BorderAnimatedContainer>
        </div>
    )
}

export default ChatPage