'use client'
import React, { useEffect, useState } from 'react'
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { api } from '../../../../convex/_generated/api';
import { useQuery } from 'convex/react';
import { Id } from '../../../../convex/_generated/dataModel';
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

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
  const person = useQuery(api.people.getUserById, {id: id as Id<"people">}); 
  const lastMessage =  useQuery(api.messages.getLastMessageById, id ? { user: id as Id<"people"> } : "skip");
  return (
    <div className={cn("flex flex-row gap-2 rounded-sm p-[12px] w-[239px]", {"bg-white": activity})}>
        <Avatar className="h-[28px] w-[28px]">
            <AvatarImage src={person?.imageUrl} alt={name} />
            <AvatarFallback className="text-xs font-medium bg-[#6F4FBD] text-white">
                {name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
            </AvatarFallback>
        </Avatar>
        {/* this is the text container */}
        <div className="flex flex-col gap-[4px]">
            <div className = "TextContainer flex justify-between grow">
                <h4 className="label12">{name}</h4>
                {lastMessage && <p className="body12">{format(lastMessage._creationTime, 'eeee')}</p>}
            </div>
            <div className="conversationText line-clamp-2">
                {lastMessage && <p className="body12">{lastMessage.content}</p>}
                {!lastMessage && <p className="body12">start a conversation!</p>}
            </div>
        </div>
    </div>
  )
}

export default PersonCard;

