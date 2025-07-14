import React from 'react'

type Props = React.PropsWithChildren<{
// some content will go here I think...
}>

const ChatTitle = (props: Props) => {
  return (
    <div className="wrapper w-full flex justify-between border-[#2A2222]/10 border-b-1 p-2">
        <div className="MainTitle flex">
            <p className="">User1</p>
            <p className="">Time Date</p>
        </div>
        <div className="Actions">
            <p>test</p>
        </div>
    </div>
  )
}

export default ChatTitle;