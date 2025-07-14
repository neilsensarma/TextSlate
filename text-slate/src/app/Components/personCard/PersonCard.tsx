import React from 'react'
//used for showing each of our conversation, will reroute us to the conversation of choice
type Props = {}

const PersonCard = (props: Props) => {
  return (
    <div className="flex gap-4">
        {/* temporary image holder */}
        <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
        
        {/* this is the text container */}
        <div className='w-full'>
            <div className = "TextContainer flex">
                <p className="w-full">User Name</p>
                <p>Date</p>
            </div>
            <div className="conversationText">
                <p> this is some text that represents the most recent conversation...</p>
            </div>
        </div>
    </div>
  )
}

export default PersonCard;

