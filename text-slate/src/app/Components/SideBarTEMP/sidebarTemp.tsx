"use client"

import React, {useState} from 'react'
import PersonCard from '../personCard/PersonCard';
import { useTextersTemp } from '@/app/hooks/useTextersTemp';
import { SignOutButton } from '@clerk/nextjs';

//trying to use data
import userData from "../../(root)/_testBackend/test.json";

type Props = React.PropsWithChildren<{
    // title: string;
    // action?: React.ReactNode;
}>;

const sidebarTemp = ({ children }: Props) => {

  const paths = useTextersTemp();
  const [users, setUser] = useState(userData);
  console.log(users);
  return (
    <div className="flex flex-col items-center gap-6 p-7 bg-[#C8B8D9]/40 rounded-s-lg text-black">
      <div>Searching Section will be here</div>
      {/* <ul className="listOfUsers flex flex-col itesm-center gap-2">
        {paths.map((path, id) => {
          return <li key={id} className="relative">
            <a href={path.href}>
              <PersonCard />
            </a>

          </li>;
          })
        }
      </ul> */}

      <ul className="listOfUsers flex flex-col items-center gap-2">
        {users.map((user) => {
          return <li key={user.id} className="relative">
            <a href={`/conversations/${user.id}`}>
              <PersonCard name={user.name} id={user.id} date={user.messageHistory[user.messageHistory.length-1].createdAt} lastMessage={user.messageHistory[user.messageHistory.length-1].content} />
            </a>

          </li>;
          })
        }
      </ul>
      <div className="temporary Sign Out button">
        <SignOutButton />  
      </div>
    </div>
  )
}

export default sidebarTemp;