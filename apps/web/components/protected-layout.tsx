"use client"

import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"

export function ProtectedLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter()
    const { data: session, isPending, error } = authClient.useSession()
    const [isRedirecting, setIsRedirecting] = useState(false)

    useEffect(() => {
        console.log("Session Status:", { session, isPending, error });
        if (!isPending && !session && !isRedirecting) {
            console.log("No session found, redirecting to login...");
            setIsRedirecting(true)
            router.push("/login")
        }
    }, [session, isPending, router, isRedirecting, error])

    if (isPending || !session) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        )
    }

    return <>{children}</>
}
