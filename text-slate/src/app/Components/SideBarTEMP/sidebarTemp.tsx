import React from 'react'

type Props = React.PropsWithChildren<{
    title: string;
    action?: React.ReactNode;
}>;

const sidebarTemp = ({ children, title, action }: Props) => {
  return (

   
    <div className = "h-full w-full p-4 flex flex-col lg:flex-row gap-4">
        <div>Searching?</div>
        <main className = "h-[calc(100%-80px)"> {children}</main>
    </div>
  )
}

export default sidebarTemp;