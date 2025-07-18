import React from 'react'
import ChatTitle from '../ChatTitle/ChatTitle'
import ChatInputBar from '../ChatInputBar/ChatInputBar'
import ChatBox from '../ChatBox/ChatBox'
import Message from '../message'

type Props = React.PropsWithChildren<{
    conversationId: string;
}>
//this will fill up the screen with a white card 
const ConversationContainer = ({children, conversationId}: Props) => {
  return (
    //this is the container for the conversation
    <div className='lg:flex flex-col h-full w-full items-center justify-center text-black bg-white rounded-lg'>
        <ChatTitle name={conversationId} userLoc="Location1"/>
        <div className="conversationContent grow p-8 bg-white w-full flex-col justify-center text-black">
            <p>test text</p>
            <Message fromCurrentUser={true} senderImage="" senderName={conversationId} lastByUser={false} content={["sample message!"]} createdAt={100} type="" tone="happy" />
            <Message fromCurrentUser={true} senderImage="" senderName={conversationId} lastByUser={false} content={["This is a test message part 2!"]} createdAt={200} type="" tone="happy" />
            {children}
        </div>
        {/* <ChatBox /> */}
        <ChatInputBar />
    </div>
  )
}

export default ConversationContainer;