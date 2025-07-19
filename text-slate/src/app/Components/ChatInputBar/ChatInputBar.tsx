import React from 'react'
import Form from 'next/form';
import { v4 as uuidv4 } from 'uuid';
import { useFormState, useFormStatus } from 'react-dom';

    // function generateUniqueId() {
    //   return uuidv4(); // Generates a unique string
    // }

type Props = {}
export async function createMessage(formData: FormData) {
  //'use server'
  const content = formData.get('message');
  return content;
}
const ChatInputBar = (props: Props) => {
  function onSubmit() {
    console.log("we put something in! Let's send it to the AI");
    //have it push content into the conversation json
    /*
    1. get the user name
    2. take content from chat bar
    3. inject new message content with
      a. id = randNum
      b. createdat = Date.now()
      c. fromCurrentUser = true
      d. content = {original: content From Chat bar, trasnlation: WIP}
      e. tone = "happy"
    4. check the previous message, if it's from the user who sent this message, set lastMessage to false
    */
    //const content = formData.get('message');
    

  }

  const initialState = {
    message: null,
  }

  function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <button type="submit" aria-disabled={pending} className="placeholderbutton bg-gray-200 rounded-sm p-2">
        Submit
      </button>
    )

  }
  //const [state, formAction] = useFormState(createMessage, initialState);

  return (  
    <div className="p-[24px] w-full flex flex-row gap-2">
        <div className="grow outline-1 outline-gray-300 rounded-sm flex items-center p-2">
          <Form action="/test" className="w-full">
            <input type="text" name="message" id="chatInput" className="w-full outline-none"></input>
          </Form>
        </div>
        <SubmitButton />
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