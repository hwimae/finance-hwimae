import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AppProvider } from '@/contexts/app-context'
import { ToastProvider } from '@/contexts/toast-context'
import { GlobalToastContainer } from '@/components/ui/global-toast-container'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'Finance Project - Quản lý tài chính cá nhân',
    template: '%s | Finance Project',
  },
  description: 'Ứng dụng quản lý tài chính cá nhân giúp theo dõi chi tiêu, ngân sách và danh mục hàng tháng.',
  keywords: ['tài chính cá nhân', 'quản lý chi tiêu', 'ngân sách', 'theo dõi giao dịch'],
  authors: [{ name: 'Finance Project' }],
  creator: 'Finance Project',
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: '/',
    siteName: 'Finance Project',
    title: 'Finance Project - Quản lý tài chính cá nhân',
    description: 'Theo dõi chi tiêu, quản lý ngân sách và xem tổng quan tài chính cá nhân trên một giao diện đơn giản.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${inter.variable} ${inter.className} antialiased`}>
        <ToastProvider>
          <AppProvider>{children}</AppProvider>
          <GlobalToastContainer />
        </ToastProvider>
      </body>
    </html>
  )
}
