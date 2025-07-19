import React from 'react'

type Props = {}

const ChatInputBar = (props: Props) => {
  return (
    <div className="p-[24px] w-full flex flex-row gap-2">
        <div className="grow outline-1 outline-gray-300 rounded-sm flex items-center p-2">
            text
        </div>
        <div className="placeholderbutton bg-gray-200 rounded-sm p-2">
            <p>text</p>
        </div>
    </div>
  )
}
// for future reference:

/*

<input var="message1"></input>

message1 will be passed into const prompt = "can you translate this " + message1 + in a + x + tone;

essentially, typing gets boiled down into

- message gets written
- once a timer runs out, the ai will
1. detect tone by us prompting "out of X tones, which tone is this?"
2. translate the message by taking in the prompt "can you translate + inputMessage + in a + x + tone"
- user presses send OR user can regenerate
- we send out an object with the translation and the original
*/

export default ChatInputBar;