import React from 'react'
import ChatTitle from '../ChatTitle/ChatTitle'
import ChatInputBar from '../ChatInputBar/ChatInputBar'

type Props = React.PropsWithChildren<{}>
//this will fill up the screen with a white card 
const ConversationContainer = ({children}: Props) => {
  return (
    //this is the container for the conversation
    <div className='lg:flex flex-col h-full w-full items-center justify-center text-black bg-white rounded-lg'>
        <ChatTitle />
        <div className="conversationContent grow p-8 bg-gray-50 w-full justify-center">
            {children}
        </div>
        <ChatInputBar />
    </div>
  )
}

export default ConversationContainer;