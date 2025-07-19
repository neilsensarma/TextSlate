import ConversationContainer from '@/app/Components/conversation/conversationContainer';
import React from 'react'

type Props = {
  params: {
    conversationId: string;
  }
}

const ConversationPage = ({params: {conversationId}}: Props) => {
  return (
    <ConversationContainer conversationId={conversationId}>
      {/* <p>showing: {conversationId}</p> */}
    </ConversationContainer>
  )
}

export default ConversationPage;