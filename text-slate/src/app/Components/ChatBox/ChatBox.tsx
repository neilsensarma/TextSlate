import styles from './ChatBox.module.css';
import React from 'react'

type Props = {}

const ChatBox = (props: Props) => {
  return (
    <div className="grow p-8 bg-gray-50 w-full justify-center">
            <p>The chatting will be done here</p>
        </div>
  )
}

export default ChatBox;


/* the structure of the chat box should be

div wrapper that takes up everything
    div container for the about content
    div content that will be dynamically storing the messages as they appear

    type bar

*/

