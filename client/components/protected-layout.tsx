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
        if (!isPending && !session && !isRedirecting) {
            setIsRedirecting(true)
            router.push("/login")
        }
    }, [session, isPending, router, isRedirecting])

    if (isPending || !session) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        )
    }

    return <>{children}</>
}
