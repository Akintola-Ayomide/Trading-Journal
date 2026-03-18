"use client"

import { ProtectedLayout } from "@/components/protected-layout"

export default function InsightsLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <ProtectedLayout>{children}</ProtectedLayout>
}
