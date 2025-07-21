'use client'

import React, {useState} from 'react'
import PersonCard from '../personCard/PersonCard';
import { useTextersTemp } from '@/app/hooks/useTextersTemp';
import { SignOutButton } from '@clerk/nextjs';
import { useQuery } from "convex/react";
import { api } from '../../../../convex/_generated/api';
import { Send, Globe, MessageCircle, Edit } from 'lucide-react';

//trying to use data
import userData from "../../(root)/_testBackend/test.json";

type Props = React.PropsWithChildren<{
    // title: string;
    // action?: React.ReactNode;
}>;

const sidebarTemp = ({ children }: Props) => {

  const convexUsers = useQuery(api.people.getPeople);

  const InnerSidebar = () => {
    if (convexUsers === undefined) return (<p className="flex-1 flex items-center  border-[#2A2222]/10 border-b-1">Loading...</p> )
    else if (convexUsers.length === 0) return <p className="flex-1 flex items-center border-[#2A2222]/10 border-b-1">No users found!</p>;
    else return (
      <div className="flex-1 flex flex-col items-center border-[#2A2222]/10 border-b-1">
        {convexUsers?.map((user) => 
        <a key = {user._id} href={`/conversations/${user._id}`}>
          <PersonCard name={user.name} id={user._id} date={10000} />
        </a>)}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center gap-[8px] px-[8px] w-[255px] shrink-0 bg-[#C8B8D9]/40 rounded-s-lg text-black">
        <div className="p-[12px] flex flex-row justify-between items-center w-full border-[#2A2222]/10 border-b-1">
          <h2 className="label14">TextSlate</h2>
          <Edit className="h-[20px] w-[20px] shrink-0"></Edit>
        </div>
        <InnerSidebar />
        <div className="p-[16px] w-full">
          <SignOutButton>
            <button className="bg-[#C593FB] py-2 px-4 w-full justify-center rounded-md">Sign Out
            </button>
          </SignOutButton>
        </div>
       
    </div>
  )
}

export default sidebarTemp;