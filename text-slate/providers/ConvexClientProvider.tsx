"use client";

import React from "react"
import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";
import { ReactNode } from 'react'


// type Props = {
//     children: React.ReactNode
// }

// const CONVEX_URL = process.env.
// NEXT_PUBLIC_CONVEX_URL || "";

// const convex = new ConvexReactClient
// (CONVEX_URL);

// const ConvexClientProvider = ({children}: Props) => {
//     return <ClerkProvider>
//         <ConvexProviderWithClerk useAuth={useAuth} client={convex}>
//             {children}
//         </ConvexProviderWithClerk>
//     </ClerkProvider>
// }

// export default ConvexClientProvider

if (!process.env.NEXT_PUBLIC_CONVEX_URL) {
  throw new Error('Missing NEXT_PUBLIC_CONVEX_URL in your .env file')
}

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL)

export default function ConvexClientProvider({ children }: { children: ReactNode }) {
  return (
    <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
      {children}
    </ConvexProviderWithClerk>
  )
}