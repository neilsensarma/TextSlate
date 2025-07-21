'use client'

import React from 'react'
import { useState, useEffect } from 'react';
import { format } from 'date-fns'

type Props = {
// some content will go here I think...
  name?: string;
  userLoc: string;
}

const ChatTitle = ({name, userLoc}: Props) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every second

    return () => clearInterval(timer); // Cleanup on unmount
  }, []);

  // Format time using date-fns
  const formatTime = (date: Date) => {
    return format(date, 'h:mm a'); // 12-hour format with seconds
  };
  return (
    <div className="wrapper w-full flex justify-between border-[#2A2222]/10 border-b-1 p-2">
        <div className="MainTitle flex flex-row justify-center items-center gap-2">
            <p className="label14">{name}</p>
            <p className="body14">{formatTime(currentTime)}</p>
        </div>
        <div className="body14">
            <p> </p>
        </div>
    </div>
  )
}

export default ChatTitle;