'use client'
import React, { useState } from 'react'
import {format} from "date-fns";
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type Props = {
    //this is letting us know if it's a user or not
    fromCurrentUser: boolean;
    //this is the image of the sender
    //senderImage: string;
    //this is the name of the sender
    senderName: string;
    //if it's the last message, it'll be styled differently
    lastByUser: boolean;
    //this is where we store our content
    content: {original: string, translation: string};
    //date??
    createdAt: number;
    //not entirely sure what this one will be...
    //type: string;
    //this is the tone...
    tone: string;
    userImgUrl?: string;
}

const Message = ({fromCurrentUser, userImgUrl, senderName, lastByUser, content, createdAt, tone}: Props) => {
    const formatTime = (timestamp: number) => {return format(timestamp, "HH:mm a");}
    
    const [state, modifyState] = useState({action: fromCurrentUser ?  "see translation" : "see original", translationShown: false});

    function handleClick() {
        console.log(state.action);
        if (state.translationShown) {
            modifyState({action: fromCurrentUser ? "see translation" : "see original", translationShown: false});
            console.log("clicked when translation is shown");
        } else {
            modifyState({action: fromCurrentUser ? "hide translation" : "hide original", translationShown: true});
            console.log("clicked when translation is not shown!");
        }
    }

    function toneEmoji(tone: string) {
        if (tone === "happy") {
            return "☺️"
        } else if (tone === "sad") {
            return "😢"
        } else if (tone === "funny") {
            return ("😎")
        } else if (tone === "enthusiastic") {
            return "🤩"
        } else if (tone === "angry") {
            return "😡"
        } else if (tone === "sympathetic") {
            return "💕"
        } else if (tone === "thinking") {
            return "🤔"
        } else {
            return "😐"
        }
    }

    //const messageEmoji = toneEmoji(tone);
    //console.log(messageEmoji);
    // function handleClick() {
    //     modifyTest(prevTest => "clicked!");
    //     console.log("clicked!");
    // }
  return (

    //current version of the message component

    // <div className="parentWrapper flex flex-row items-start justify-start gap-2 p-2">
    //     <div className="textContent flex flex-col inline-flex gap-[8px]">
    //         <p>{senderName} | {formatTime(createdAt)} </p>
    //         <div className="textBubble inline-flex bg-gray-200 py-[6px] px-[12px] rounded-r-sm rounded-t-sm relative">
    //             <p>{content[0]}</p>
    //             <div className="bg-gray-200 h-[20px] w-[20px] absolute -bottom-[10px] -left-[10px] rounded-lg flex items-center justify-center">
    //                 <div className="emote rounded-lg h-[12px] w-[12px] bg-gray-400"></div>
    //             </div>
    //         </div>
    //         <button className="inline-flex">see original</button>
    //     </div>
    // </div>

    <div className={cn(" flex flex-row flex-1 gap-[12px] items-end", {
        "justify-end flex-row-reverse": fromCurrentUser,
    })}>
        {!fromCurrentUser && 
        <div className="pb-[28px] flex h-full">
            <Avatar className="h-[28px] w-[28px]">
                <AvatarImage src={userImgUrl} alt={senderName} />
                <AvatarFallback className="text-xs font-medium bg-[#6F4FBD] text-white">
                    {senderName?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                </AvatarFallback>
            </Avatar>
        </div>}
        

        {fromCurrentUser && 
        <div className="pb-[28px] flex h-full">
            <Avatar className="h-[28px] w-[28px]">
                <AvatarImage src={userImgUrl} alt={"User Name"} />
                <AvatarFallback className="text-xs font-medium bg-[#4fb7bd] text-black">
                    {"User Name".split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                </AvatarFallback>
            </Avatar>
        </div>
        }
        <div className={cn("rowForEverything flex flex-col flex-1 gap-[12px]", {"order-1 items-end": fromCurrentUser, "order-2 items-start": !fromCurrentUser})}>
            <div className="flex flex-row gap-1">
                <p className="label12 text-gray-600">{!fromCurrentUser? senderName : "User Name"}</p>
                <p className="body12">{formatTime(createdAt)}</p>
            </div>
            
            <div className={cn("relative textBubble px-[12px] py-[6px] gap-12 rounded-sm max-w-[70%]",{
                "bg-primary text-primary-foreground": fromCurrentUser,
                "bg-secondary text-secondary-foreground": !fromCurrentUser,
                "rounded-br-none":lastByUser && fromCurrentUser,
                "rounded-bl-none":lastByUser && !fromCurrentUser,
            })}> 
                <p className="body14 text-wrap break-words whitespace-pre-wrap">
                    {content.original}
                </p>
                <div className = {state.translationShown ? "visible border-t-1 border-black/10 flex pt-[4px]" : "hidden "}>
                    <p className="body14 text-wrap break-words whitespace-pre-wrap text-gray-500">
                        {content.translation}
                    </p>
                </div>
                <div className={cn("h-[20px] w-[20px] absolute -bottom-[10px] rounded-lg flex items-center justify-center", {
                    "bg-primary -right-[10px]": fromCurrentUser,
                    "bg-secondary -left-[10px]": !fromCurrentUser,
                })}>
                    <div className="emote rounded-lg">
                        <p className="text-[16px]">
                            {toneEmoji(tone)}
                        </p>
                    </div>
                </div>
            </div>
            <button onClick={handleClick} className = {cn("body12 underline", {"visible" : lastByUser, "hidden": ! lastByUser})}>{state.action}</button>
        </div>
    </div>
  )
}


export default Message;