'use client'
import React, { useState } from 'react'
import ChatTitle from '../ChatTitle/ChatTitle'
import ChatInputBar from '../ChatInputBar/ChatInputBar'
import ChatBox from '../ChatBox/ChatBox'
import Message from '../message'
import userData from "../../(root)/_testBackend/test.json";

type Props = React.PropsWithChildren<{
    conversationId: string;
}>
//this will fill up the screen with a white card 
const ConversationContainer = ({children, conversationId}: Props) => {
  //need to add correct data here but it's fine for now
    const [messages, setMessages] = useState(userData[0].messageHistory);

  return (
    //this is the container for the conversation
    <div className='flex flex-col h-full w-full items-center justify-center text-black bg-white rounded-lg'>
        <ChatTitle name={conversationId} userLoc="Location1"/>
        <div className="conversationContent grow px-[24px] bg-white w-full flex flex-col gap-[16px] justify-end">
            {/* <p>test text</p> */}
            {children}
            {messages.map((message) => {
              return (
              <div key={message.id}>
                <Message fromCurrentUser={message.fromCurrentUser} senderName={userData[0].name} lastByUser={message.lastMessage} content={{original: message.content, translation: message.translation}} createdAt={message.createdAt} tone="happy" />
            
              </div>)})}
        {/* <Message fromCurrentUser={true} senderImage="" senderName={conversationId} lastByUser={false} content={{original: "sample message!", translation: "translation"}} createdAt={100} type="" tone="happy" />
        //     <Message fromCurrentUser={false} senderImage="" senderName={conversationId} lastByUser={true} content={{original: "sample message!", translation: "translation"}} createdAt={100} type="" tone="happy" />
        //     <Message fromCurrentUser={true} senderImage="" senderName={conversationId} lastByUser={false} content={{original: "This is a test message part 2!", translation: "translation"}} createdAt={200} type="" tone="happy" />
        //     <Message fromCurrentUser={true} senderImage="" senderName={conversationId} lastByUser={true} content={{original: "This is a super long message I just want to see what happens once this system wraps and whatnot and besides isn't it cool to see everything generated and stuff I mean c'mon", translation: "translation"}} createdAt={200} type="" tone="happy" />
        //  */}
        </div>
        {/* <ChatBox /> */}
        <ChatInputBar />
    </div>
  )
}

export default ConversationContainer;