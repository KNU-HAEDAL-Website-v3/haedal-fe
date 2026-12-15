import {AuthProvider} from '../shared/components/AuthProvider';
import '../shared/styles/global.css' //공통 css 한 번 선언
import Router from './Router.tsx'

export default function App() {
    return <AuthProvider><Router /></AuthProvider>
}