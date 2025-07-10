import ChatBox from './Components/ChatBox/ChatBox'
import Users from './Components/Users/Users'

export default function Page()
{
  return (
  <div className="container">
    <Users></Users>
    <ChatBox></ChatBox>
  </div>
  )
}