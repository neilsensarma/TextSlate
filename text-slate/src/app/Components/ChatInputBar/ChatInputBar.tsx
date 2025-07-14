import React from 'react'

type Props = {}

const ChatInputBar = (props: Props) => {
  return (
    <div className="p-2 w-full flex flex-row gap-2">
        <div className="grow outline-1 outline-gray-300 rounded-sm flex items-center p-2">
            text
        </div>
        <div className="placeholderbutton bg-gray-200 rounded-sm p-2">
            <p>text</p>
        </div>
    </div>
  )
}

export default ChatInputBar;