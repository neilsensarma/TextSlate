import React from 'react'

type Props = React.PropsWithChildren<{}>
//this will fill up the screen with a white card 
const ConversationContainer = ({children}: Props) => {
  return (
    //this is the container for the conversation
    <div className='lg:flex-row h-full w-full p-2 items-center justify-center text-black bg-white rounded-lg'>
        <div className = "title navBar w-full">This is where the title will go</div>
        {children}
        <div className = "input">
          This is where the input field will go
        </div>
    </div>
  )
}

export default ConversationContainer;