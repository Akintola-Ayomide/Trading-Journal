"use client"

import { ProtectedLayout } from "@/components/protected-layout"

export default function TradesLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <ProtectedLayout>{children}</ProtectedLayout>
}
