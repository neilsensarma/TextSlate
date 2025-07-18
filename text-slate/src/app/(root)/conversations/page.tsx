import React from 'react'
import ConversationFallback from '@/app/Components/conversation/conversationFallback'
type Props = {
  // params: {
  //   conversationId: Id<"conversations">
  // }
}

const ConversationsPage = (props: Props) => {
  return <ConversationFallback />;
}

export default ConversationsPage;