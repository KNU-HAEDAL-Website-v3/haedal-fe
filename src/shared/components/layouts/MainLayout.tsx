/**
 * 최대한 단순하게 유지 !!
 */
import { Outlet } from 'react-router'

import Background from './Background'
import Header from '../Header'
import Footer from '../Footer'
import {ModalProvider} from '../Modal'
import '../../styles/MainLayout.css'

export default function MainLayout() {
    return (
        <div className="haedal-home">
            <Background />
            <ModalProvider>
                <Header />
                <main>
                    <Outlet />
                </main>
                <Footer />
            </ModalProvider>
        </div>
    )
}
