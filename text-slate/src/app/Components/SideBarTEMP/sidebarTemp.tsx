"use client"

import React from 'react'
import PersonCard from '../personCard/PersonCard';
import { useTextersTemp } from '@/app/hooks/useTextersTemp';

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
      
        <main className = "h-[calc(100%-80px)"> {children}</main>
    </div>
  )
}

export default sidebarTemp;