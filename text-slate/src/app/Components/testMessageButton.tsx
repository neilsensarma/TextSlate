"use client"

import React from 'react'
import { Id } from '../../../convex/_generated/dataModel'
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useEffect } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { createMessageSchema } from '@/lib/zod';
import { useState } from 'react';

type Props = {
    conversationId: Id<"people">;
}
type MessageFormData = {
    content: string,
    sentByCurrentUser?: boolean,
    //translation?: string,
    createdAt?: number,
};

const TestMessageButton = ({conversationId}: Props) => {
    const sendMessage = useMutation(api.messages.sendMessage);
    
      const [messageText, setMessageText] = useState("");
    
      const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!messageText.trim()) return;
    
        // const userId = conversationId;
        await sendMessage({
          user: conversationId,
          content: messageText,
          sentByCurrentUser: false,
          translation: "",
          createdAt: 100,
          tone: "ahh"
        });
    
        setMessageText("");
      }

  return (

    <form onSubmit={handleSend} className="p-[24px] w-full flex flex-row gap-2">
      <input 
        type="text" 
        value={messageText}  
        onChange={(e) => setMessageText(e.target.value)}
        placeholder="Type a message"
        className="border rounded px-3 py-2 w-full"
      >
      </input>
      <button onClick={() => console.log("TestMessageButton clicked! " + conversationId)}>Generate A text from XYZ</button>
    </form>

    
  )
}

export default TestMessageButton;