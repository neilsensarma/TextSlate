import React from 'react';
import SidebarTemp from '../Components/SideBarTEMP/sidebarTemp';
import '../globals.css';
type Props = React.PropsWithChildren<{}>;

const layout = ({children}: Props) => {
    return (
        //the main container will have some kind of image
        <div className="bg-gray-100 h-screen w-screen flex flex-col items-center justify-center">
            {/* this is the box for everything */}
            <div className="container bg-clip-content">
                {/* this will be the sidebar */}
                <SidebarTemp></SidebarTemp>
                {children}
            </div>
        </div>
        
    )
}

export default layout;