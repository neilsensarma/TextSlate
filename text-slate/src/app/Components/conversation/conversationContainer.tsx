'use client'
import React, { useState } from 'react'
import ChatTitle from '../ChatTitle/ChatTitle'
import ChatInputBar from '../ChatInputBar/ChatInputBar'
import ChatBox from '../ChatBox/ChatBox'
import Message from '../message'
import userData from "../../(root)/_testBackend/test.json";
import TestMessageButton from '../testMessageButton'
import { Id } from '../../../../convex/_generated/dataModel'
import { useQuery } from "convex/react";
import { api } from '../../../../convex/_generated/api';

type Props = React.PropsWithChildren<{
    conversationId: string;
}>
//this will fill up the screen with a white card 
const ConversationContainer = ({children, conversationId}: Props) => {
  //need to add correct data here but it's fine for now
    const [messages, setMessages] = useState(userData[0].messageHistory);
    const id: Id<"people"> = conversationId as Id<"people">;
    const person = useQuery(api.people.getUserById, {id: id});
    const personId = person?._id as Id<"people">;

    console.log(person);
    const conversation = useQuery(api.messages.getMessagesById, personId ? { user: personId } : "skip");
    console.log(conversation);
    //const convexUsers = useQuery(api.messages.getMessagesById, );

  return (
    //this is the container for the conversation
    <div className='flex flex-col h-full w-full text-black bg-white rounded-lg'>
        <ChatTitle name={conversationId} userLoc="Location1"/>
        <div className="conversationWrapper flex-1 overflow-y-scroll px-[24px] w-full gap-[16px] justify-center">
          <div className="conversationContent overflow-y-scroll w-full h-fit flex flex-col gap-[16px] justify-end">
              {/* <p>test text</p> */}
              {children}
              {conversation?.map((message) => {
                return (
                <div key={message._id}>
                  <Message fromCurrentUser={message.sentByCurrentUser} senderName={person?.name as string} lastByUser= {true} content={{original: message.content, translation: message.translation}} createdAt={message.createdAt} tone="happy" />
              
                </div>)})}
          </div>
        </div>
        
        <ChatInputBar conversationId={id}/>
        <TestMessageButton conversationId={conversationId}/>
    </div>
  )
}

export default ConversationContainer;