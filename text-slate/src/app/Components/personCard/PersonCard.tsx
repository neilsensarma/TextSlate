'use client'
import React, { useEffect, useState } from 'react'
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { api } from '../../../../convex/_generated/api';
import { useQuery } from 'convex/react';
import { Id } from '../../../../convex/_generated/dataModel';
//used for showing each of our conversation, will reroute us to the conversation of choice
type Props = {
  name?: string;
  date?: number;
  lastMessage?: string;
  id: string;
}

const PersonCard = ({name, date, id}: Props) => {
  const [activity, setActivity] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    console.log("I'm listening to activity");
    if (pathname.endsWith(id)) {
      setActivity(true)
    }
  })
  const lastMessage =  useQuery(api.messages.getLastMessageById, id ? { user: id as Id<"people"> } : "skip");
  console.log(lastMessage);
  return (
    <div className={cn("flex flex-row gap-2 rounded-sm p-2", {"bg-white": activity})}>
        {/* temporary image holder */}
        <div className="h-[28px] w-[28px] bg-gray-200 rounded-full shrink-0 "></div>
        
        {/* this is the text container */}
        <div className="flex inline">
            <div className = "TextContainer flex justify-between grow">
                <h4>{name}</h4>
                <p>{date}</p>
            </div>
            <div className="conversationText">
                <p className="body12">{lastMessage}</p>
            </div>
        </div>
    </div>
  )
}

export default PersonCard;

