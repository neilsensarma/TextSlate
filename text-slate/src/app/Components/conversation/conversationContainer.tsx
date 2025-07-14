import React from 'react'

type Props = React.PropsWithChildren<{}>
//this will fill up the screen with a white card 
const ConversationContainer = ({children}: Props) => {
  return (
    <div className='lg:flex h-full w-full p-2 items-center justify-center text-black bg-white rounded-lg'>
        {children}
    </div>
  )
}

export default ConversationContainer;