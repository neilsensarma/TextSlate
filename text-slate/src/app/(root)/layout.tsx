import React from 'react';
import SidebarTemp from '../Components/SideBarTEMP/sidebarTemp';

type Props = React.PropsWithChildren<{}>;

const layout = ({children}: Props) => {
    return (
        <div className="container">
            <div>"this is going to be the sidebar</div>
            <p>I want to know where I am</p>
            {children}
        </div>
    )
}

export default layout;