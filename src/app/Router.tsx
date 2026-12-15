import MembersPage from '../features/members/MembersPage';
/**
 * Router 라우터
 * 라우터는 url과 페이지를 연결합니다
 * 이 파일을 최대한 깔끔하게 (큰 수정없이) 유지해주세요
 * 세부 구현은 각 layouts, page, header, footer 등에서 진행해주세요
 *
 * 필요한 페이지만 import 해놓고
 * 말그대로 라우터만 연결해놓는 그런느낌~~
 */
import { BrowserRouter, Route, Routes} from 'react-router'

import SiteLayout from '../shared/components/layouts/MainLayout.tsx'
// TODO: import 404페이지 from ../shared/에 구현할 것

// 폴더의 index.ts를 이용하여 page 가져오는 방식
import HomePage from '../features/home'
import SecretBoardPage from '../features/secretboard'
import ContributionPage from '../features/contribution'
import SchedulePage from '../features/schedule'

/**
 * @constructor
 *  SiteLayout에서 헤더-페이지-푸터 구조를 형성하고 있음
 *  따라서 하위에 정의된 페이지들이 공통적으로 헤더와 푸터를 가질 수 있게됨
 *  해당 구조를 보고 싶으면 shared/components/layouts/MainLayout.tsx를 참고하세요!!
 *
 *  TODO: path *에 대한 element null은 404페이지를 구현 후 연결해야함
 */
export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<SiteLayout />}>
                    <Route index element={<HomePage/>} />
                    <Route path="/login" element={<HomePage />} />
                    <Route path="/members" element={<MembersPage />} />
                    <Route path="/secretboard" element={<SecretBoardPage />} />
                    <Route path="/schedule" element={<SchedulePage />} />
                    <Route path="/contribution" element={<ContributionPage />} />
                    <Route path="*" element={null} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
