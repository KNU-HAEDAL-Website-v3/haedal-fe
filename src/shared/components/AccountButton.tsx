import {useEffect, useState} from 'react';
import {useLocation, useNavigate} from 'react-router';
import {authBase, canManageMembers, useAuth, roleLabels, serviceLabels, type Member} from '../auth';
import {useModal} from '../hooks/useModal';
import {Button} from './Button';
import {LoginDialog} from './dialogs/LoginDialog';

function AccountDialog({member}: {member: Member}) {
    const {close} = useModal();
    const navigate = useNavigate();
    const [state, setState] = useState<'idle' | 'pending' | 'failed'>('idle');
    async function logout() {
        setState('pending');
        try {
            const response = await fetch(authBase + '/logout', {method: 'POST', credentials: 'include'});
            if (!response.ok) throw new Error();
            location.replace('/');
        } catch {
            setState('failed');
        }
    }
    return (
        <>
            <span className="eyebrow pixel">MY ACCOUNT</span>
            <h2>{member.name}</h2>
            <p>{member.status === 'PENDING' ? '운영진의 승인을 기다리고 있어요.' : roleLabels[member.globalRole]}</p>
            {Object.entries(member.serviceRoles ?? {}).map(([service, role]) => (
                <p key={service}>{serviceLabels[service as keyof typeof serviceLabels]} · {roleLabels[role]}</p>
            ))}
            <p className="account-id">회원 ID · {member.loginId}</p>
            {state === 'failed' && <p role="alert">로그아웃하지 못했어요. 다시 시도해 주세요.</p>}
            {canManageMembers(member) && <Button className="mint" onClick={() => {
                close();
                navigate('/members');
            }}>회원 관리</Button>}
            <Button disabled={state === 'pending'} onClick={logout}>로그아웃</Button>
        </>
    );
}

export default function AccountButton() {
    const member = useAuth();
    const {open} = useModal();
    const {pathname, search} = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (pathname !== '/login') return;
        const params = new URLSearchParams(search);
        open(<LoginDialog error={params.get('error')} returnTo={params.get('returnTo') || '/'} />);
        navigate('/', {replace: true});
    }, [pathname, search, open, navigate]);

    if (member === undefined) return <Button className="small account" disabled>확인 중…</Button>;
    return member
        ? <Button className="small account" onClick={() => open(<AccountDialog member={member} />)}>
            {member.avatarUrl && <img src={member.avatarUrl} alt="" referrerPolicy="no-referrer" />}
            <span>{member.name}</span>
        </Button>
        : <Button className="small account" onClick={() => open(<LoginDialog />)}>로그인</Button>;
}
