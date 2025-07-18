import { ClerkProvider,SignedIn } from '@clerk/nextjs'
import ConvexClientProvider from '../../providers/ConvexClientProvider'
import './index.css'
export default function RootLayout({
  children,
}:{
  children: React.ReactNode
})
{
  return (
    <html lang = "en">
      <body>
        <ClerkProvider>
          <ConvexClientProvider>
            {children}
            </ConvexClientProvider>
        </ClerkProvider>
        </body>
    </html>
  )
}