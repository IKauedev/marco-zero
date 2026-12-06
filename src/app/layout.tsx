import type { Metadata } from 'next'
import { Saira, Rubik } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Effects } from '@/components/Effects'

const display = Saira({
  subsets: ['latin'],
  variable: '--font-display',
  axes: ['wdth'],
  display: 'swap',
})
const body = Rubik({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: 'Marco Zero: a história das empresas e de quem as construiu',
    template: '%s · Marco Zero',
  },
  description:
    'Como nasceram as empresas que mudaram o mundo, e as pessoas por trás delas. Cada capítulo com a fonte ao lado.',
  icons: { icon: '/icon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#conteudo">
          Ir para o conteúdo
        </a>
        <Effects />
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
