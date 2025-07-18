import React from 'react'
//this should be the page with the sidebar...?
type Props = React.PropsWithChildren<{}>
import '../../globals.css';
import ConversationFallback from '@/app/Components/conversation/conversationFallback';

const ConversationsLayout = ({children}: Props) => {
  console.log('this is a test');
  return (
    <div className="h-full w-full p-2">
        {/* <p>conversations</p> */}
        
        {children}
    </div>
    
  )
}

export default ConversationsLayout