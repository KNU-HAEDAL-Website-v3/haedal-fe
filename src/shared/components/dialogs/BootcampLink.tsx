import {Button} from '../Button';
import type {ReactNode} from 'react';
import {useModal} from '../../hooks/useModal';

export function BootcampLink({href, children}: {href?: string; children: ReactNode}) {
    const modal = useModal();

    if (href) return <a href={href} className="button mint">{children}</a>;

    return (
        <Button className="mint" onClick={() => modal.open(<BootcampDetails />)}>
            {children}
        </Button>
    );
}

function BootcampDetails() {
    return (
        <>
            <span className="eyebrow pixel">BOOTCAMP</span>
            <h2>2학기 부트캠프 안내</h2>
            <p>Python부터 웹 개발, AI까지! 관심 있는 트랙을 선택하고 동료와 함께 새로운 배움을 시작해 보세요. 처음 코딩을 접하는 분도 참여할 수 있습니다.</p>
            <p>실제 모집 일정과 운영 세부 사항은 동아리 운영진에게 확인해 주세요.</p>
        </>
    );
}
