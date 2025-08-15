import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ระบบจัดการการซ่อมเครื่องใช้ไฟฟ้า',
  description: 'ระบบจัดการการซ่อมเครื่องใช้ไฟฟ้าครบวงจร พร้อมระบบคิดเงิน บันทึกข้อมูล และออกใบรับประกัน',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
