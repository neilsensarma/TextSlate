"use client"

import React, {useState} from 'react'
import PersonCard from '../personCard/PersonCard';
import { useTextersTemp } from '@/app/hooks/useTextersTemp';
import { SignOutButton } from '@clerk/nextjs';
import { useQuery } from "convex/react";
import { api } from '../../../../convex/_generated/api';

//trying to use data
import userData from "../../(root)/_testBackend/test.json";

type Props = React.PropsWithChildren<{
    // title: string;
    // action?: React.ReactNode;
}>;

const sidebarTemp = ({ children }: Props) => {

  const convexUsers = useQuery(api.people.getPeople);
  if (convexUsers === undefined) {
    return (
      <div className="flex flex-col items-center gap-6 p-7 bg-[#C8B8D9]/40 rounded-s-lg text-black">
        <p>Loading...</p>
      </div>
    );
  }

  if (convexUsers.length === 0) {
    return (
      <div className="flex flex-col items-center gap-6 p-7 bg-[#C8B8D9]/40 rounded-s-lg text-black">
        <p>No users found.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 p-7 w-[320px] bg-[#C8B8D9]/40 rounded-s-lg grow">
      <div>Searching Section will be here</div>

      <div className="grow">
        {convexUsers?.map((user) => 
        <a key = {user._id} href={`/conversations/${user._id}`}>
          <PersonCard name={user.name} id={user._id} date={10000} />
        </a>)}
      </div>

      {/* <ul className="listOfUsers flex flex-col items-center gap-2">
        {users.map((user) => {
          return <li key={user.id} className="relative">
            <a href={`/conversations/${user.id}`}>
              <PersonCard name={user.name} id={user.id} date={user.messageHistory[user.messageHistory.length-1].createdAt} lastMessage={user.messageHistory[user.messageHistory.length-1].content} />
            </a>

          </li>;
          })
        }
      </ul> */}
      <div className="temporary Sign Out button">
        <SignOutButton />  
      </div>
    </div>
  )
}

export default sidebarTemp;