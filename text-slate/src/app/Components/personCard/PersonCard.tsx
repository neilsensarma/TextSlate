'use client'
import React, { useEffect, useState } from 'react'
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
//used for showing each of our conversation, will reroute us to the conversation of choice
type Props = {
  name?: string;
  date?: number;
  lastMessage?: string;
  id: string;
}

const PersonCard = ({name, date, lastMessage, id}: Props) => {
  const [activity, setActivity] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    console.log("I'm listening to activity");
    if (pathname.endsWith(id)) {
      setActivity(true);
    }
  })
  return (
    <div className={cn("flex gap-4 rounded-sm p-2", {"bg-white": activity})}>
        {/* temporary image holder */}
        <div className="h-12 w-12 bg-gray-200 rounded-full "></div>
        
        {/* this is the text container */}
        <div className='w-full'>
            <div className = "TextContainer flex">
                <p className="w-full">{name}</p>
                <p>{date}</p>
            </div>
            <div className="conversationText">
                <p>{lastMessage}</p>
            </div>
        </div>
    </div>
  )
}

export default PersonCard;

