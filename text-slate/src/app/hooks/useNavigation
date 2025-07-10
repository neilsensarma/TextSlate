import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
//import { messageSquare } from 'lucide-react';
// eventually we will use lucide-react for icons
export const useNavigation = () => {
    const pathname = usePathname();

    const paths = useMemo(() => [
        {
            name: "Conversations",
            href: "/conversations",
            active: pathname.startsWith("/conversations"),
            //icon: <messageSquare />
        }
    ], [pathname]);

    return paths;
}