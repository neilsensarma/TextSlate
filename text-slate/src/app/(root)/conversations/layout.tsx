import React from 'react'
//this should be the page with the sidebar...?
type Props = React.PropsWithChildren<{}>

const ConversationsLayout = ({children}: Props) => {
  return (
    <div>{children}</div>
  )
}

export default ConversationsLayout