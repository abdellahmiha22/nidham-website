import type { Metadata } from 'next'
import { Outfit, DM_Sans, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { DottedSurface } from '@/components/ui/dotted-surface'

const outfit = Outfit({
    variable: '--font-outfit',
    subsets: ['latin'],
    weight: ['200', '300', '400', '500', '600', '700', '800'],
    display: 'swap',
})

const dmSans = DM_Sans({
    variable: '--font-dm-sans',
    subsets: ['latin'],
    weight: ['300', '400', '500', '600'],
    display: 'swap',
})

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
    display: 'swap',
})

export const metadata: Metadata = {
    title: 'Nidham — AI Revenue System for Clinics',
    description:
        'Nidham installs a 7-layer AI system that captures, engages, and books patients automatically. Built for dental and aesthetic clinics in Morocco.',
    keywords: ['AI marketing', 'clinic automation', 'patient booking', 'dental clinic', 'aesthetic clinic', 'Morocco'],
    openGraph: {
        title: 'Nidham — AI Revenue System for Clinics',
        description: 'Turn clinic visitors into booked patients. Automatically.',
        type: 'website',
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html
            lang="en"
            className={`${outfit.variable} ${dmSans.variable} ${geistMono.variable} h-full dark`}
            style={{ backgroundColor: '#000000' }}
            suppressHydrationWarning
        >
            <body className="min-h-full text-white antialiased" style={{ backgroundColor: 'transparent' }}>
                <Providers>
                    <DottedSurface />
                    {children}
                </Providers>
            </body>
        </html>
    )
}
