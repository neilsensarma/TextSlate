"use client"

import React from 'react'
import PersonCard from '../personCard/PersonCard';
import { useTextersTemp } from '@/app/hooks/useTextersTemp';
import { SignOutButton } from '@clerk/nextjs';

type Props = React.PropsWithChildren<{
    // title: string;
    // action?: React.ReactNode;
}>;

const sidebarTemp = ({ children }: Props) => {
  const paths = useTextersTemp();
  return (
    <div className="flex flex-col items-center gap-6 p-7 bg-[#C8B8D9]/40 rounded-s-lg text-black">
      <div>Searching Section will be here</div>
      <ul className="listOfUsers flex flex-col itesm-center gap-2">
        {paths.map((path, id) => {
          return <li key={id} className="relative">
            <a href={path.href}>
              <PersonCard />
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