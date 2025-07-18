import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
//import { messageSquare } from 'lucide-react';
// eventually we will use lucide-react for icons
export const useTextersTemp = () => {
    const pathname = usePathname();
    //we're gonna use each one of these as a link to different chats I hope
    const paths = useMemo(() => [
        {
            name: "User1",
            href: "/conversations/user1",
            active: pathname.startsWith("/conversations/user1"),
            //icon: <messageSquare />
        },
        {
            name: "User2",
            href: "/conversations/user2",
            active: pathname.startsWith("/conversations/user2"),
            //icon: <messageSquare />
        },
        {
            name: "User3",
            href: "/conversations/user3",
            active: pathname.startsWith("/conversations/user3"),
            //icon: <messageSquare />
        },
        {
            name: "User4",
            href: "/conversations/user4",
            active: pathname.startsWith("/conversations/user4"),
            //icon: <messageSquare />
        }
    ], [pathname]);

    return paths;
}