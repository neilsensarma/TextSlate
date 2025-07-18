import React from 'react'
import {format} from "date-fns";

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
    content: string[];
    //date??
    createdAt: number;
    //not entirely sure what this one will be...
    type: string;
    //this is the tone...
    tone: string;
}

const Message = ({fromCurrentUser, senderImage, senderName, lastByUser, content, createdAt, type, tone}: Props) => {
    const formatTime = (timestamp: number) => {return format(timestamp, "HH:mm");}
  return (
    <div className="parentWrapper flex flex-row items-start justify-start gap-2 p-2">
        <div className="textContent flex flex-col inline-flex">
            <p>{senderName} | {formatTime(createdAt)} </p>
            <div className="textBubble inline-flex bg-gray-200 py-[6px] px-[12px] rounded-r-sm rounded-t-sm rounded-">
                <p>{content[0]}</p>
            </div>
            <p>see original</p>
        </div>
    </div>
    
  )
}

export default Message;