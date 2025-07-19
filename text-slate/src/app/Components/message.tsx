'use client'
import React, { useState } from 'react'
import {format} from "date-fns";
import { cn } from '@/lib/utils';

type Props = {
    //this is letting us know if it's a user or not
    fromCurrentUser: boolean;
    //this is the image of the sender
    senderImage: string;
    //this is the name of the sender
    senderName: string;
    //if it's the last message, it'll be styled differently
    lastByUser: boolean;
    //this is where we store our content
    content: {original: string, translation: string};
    //date??
    createdAt: number;
    //not entirely sure what this one will be...
    type: string;
    //this is the tone...
    tone: string;
}

const Message = ({fromCurrentUser, senderImage, senderName, lastByUser, content, createdAt, type, tone}: Props) => {
    const formatTime = (timestamp: number) => {return format(timestamp, "HH:mm");}
    const [test, modifyTest] = React.useState("see original");
    
    const [state, modifyState] = useState({action: "see original", translationShown: false});

    function handleClick() {
        console.log(state.action);
        if (state.translationShown) {
            modifyState({action: "see original", translationShown: false});
            console.log("clicked when translation is shown");
        } else {
            modifyState({action: "hide original", translationShown: true});
            console.log("clicked when translation is not shown!");
        }
    }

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

    <div className={cn("flex-items-end", {
        "justify-end": fromCurrentUser,
    })}>
        <div className={cn("flex flex-col grow gap-4", {"order-1 items-end": fromCurrentUser, "order-2 items-start": !fromCurrentUser})}>
            <div className={cn("relative textBubble px-[12px] py-[6px] rounded-sm max-w-[70%]",{
                "bg-primary text-primary-foreground": fromCurrentUser,
                "bg-secondary text-secondary-foreground": !fromCurrentUser,
                "rounded-br-none":lastByUser && fromCurrentUser,
                "rounded-bl-none":lastByUser && !fromCurrentUser,
            })}> 
                <p className="text-wrap break-words whitespace-pre-wrap">
                    {content.original}
                </p>
                <div className = {state.translationShown ? "visible border-t-1 border-black/10 flex p-1" : "hidden "}>
                    <p className="text-wrap break-words whitespace-pre-wrap">
                        {content.translation}
                    </p>
                </div>
                <div className={cn("h-[20px] w-[20px] absolute -bottom-[10px] rounded-lg flex items-center justify-center", {
                    "bg-primary -right-[10px]": fromCurrentUser,
                    "bg-secondary -left-[10px]": !fromCurrentUser,
                })}>
                    <div className="emote rounded-lg h-[12px] w-[12px] bg-gray-400"></div>
                </div>
            </div>
            <button onClick={handleClick} className = {lastByUser ? "visible" : "hidden"}>{state.action}</button>
        </div>
    </div>
  )
}


export default Message;