'use client'
import React, { useState, useEffect, useRef } from 'react'
import ChatTitle from '../ChatTitle/ChatTitle'
import ChatInputBar from '../ChatInputBar/ChatInputBar'
import ChatBox from '../ChatBox/ChatBox'
import Message from '../message'
import userData from "../../(root)/_testBackend/test.json";
import TestMessageButton from '../testMessageButton'
import { Id } from '../../../../convex/_generated/dataModel'
import { useQuery } from "convex/react";
import { api } from '../../../../convex/_generated/api';
import ChatInputTranslator from '../../Components/ChatInputTranslator'


type Props = React.PropsWithChildren<{
    conversationId: string;
}>
//this will fill up the screen with a white card 
const ConversationContainer = ({children, conversationId}: Props) => {
  //need to add correct data here but it's fine for now
    const id: Id<"people"> = conversationId as Id<"people">;
    const person = useQuery(api.people.getUserById, {id: id});
    const personId = person?._id as Id<"people">;

    console.log(person);
    const conversation = useQuery(api.messages.getMessagesById, personId ? { user: personId } : "skip");
    console.log(conversation);
    //const convexUsers = useQuery(api.messages.getMessagesById, );

  // Auto-scroll refs
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const conversationWrapperRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [conversation]);

  const handleSendMessage = (original: string, translated: string, tone: string) => {
    console.log('Original:', original);
    console.log('Translated:', translated);
    console.log('Tone:', tone);
    // Handle sending the message
  };


  return (
    //this is the container for the conversation
    <div className='flex flex-col h-full w-full text-black bg-white rounded-lg'>
        <ChatTitle name={person?.name} userLoc="Location1"/>
         {/* Messages container with proper height management */}
            <div 
                ref={conversationWrapperRef}
                className="conversationWrapper flex-1 overflow-y-auto px-[24px] w-full justify-center min-h-0"
            >
                <div className="conversationContent w-full flex flex-col justify-end min-h-full">
                    <div className="flex flex-col gap-[16px] py-4">
                        {children}
                        {conversation?.map((message) => (
                            <div key={message._id}>
                                <Message 
                                    fromCurrentUser={message.sentByCurrentUser} 
                                    senderName={person?.name as string} 
                                    lastByUser={true} 
                                    content={{
                                        original: message.content, 
                                        translation: message.translation
                                    }} 
                                    createdAt={message.createdAt} 
                                    tone={message.tone}
                                    userImgUrl={person?.imageUrl}
                                />
                            </div>
                        ))}
                        {/* Invisible scroll target */}
                        <div ref={messagesEndRef} />
                    </div>
                </div>
            </div>
        <ChatInputTranslator
          onSendMessage={handleSendMessage}
          targetLanguage={person?.language} // or any language
          geminiApiKey="AIzaSyCnZjUFZa0iMMiQyzr64hHa77RbHqGKRek"
          conversationId={id}
          // geminiApiKey="process.env.GEMINI_API_KEY"
        />
        {/* <ChatInputBar conversationId={id}/> */}
        {/* <TestMessageButton conversationId={id}/> */}
    </div>
  )
}

export default ConversationContainer;