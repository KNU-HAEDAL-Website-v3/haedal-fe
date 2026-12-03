import type { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import './SiteLayout.css'


export default function SiteLayout({ children }: {children: ReactNode}) {
    return (
        <div className="site-layout">
            <Header />
            <main>{children}</main>
            <Footer />
        </div>
    )
}