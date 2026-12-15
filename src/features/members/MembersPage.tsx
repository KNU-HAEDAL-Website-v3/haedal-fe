import {useEffect, useState, type FormEvent} from 'react';
import {apiBase, canManageMembers, roleLabels, serviceLabels, useAuth, type Member} from '../../shared/auth';
import {Button} from '../../shared/components/Button';
import {LoginDialog} from '../../shared/components/dialogs/LoginDialog';
import {useModal} from '../../shared/hooks/useModal';
import './members.css';

const users = apiBase + '/users';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(users + path, {credentials: 'include', cache: 'no-store', ...options});
    if (!response.ok) throw new Error();
    return response.json();
}

export default function MembersPage() {
    const me = useAuth();
    const {open} = useModal();
    return <section className="members-page">
        <span className="eyebrow">HAEDAL / MEMBERS</span>
        <h1>회원 관리</h1>
        {me === undefined ? <p>계정 확인 중…</p> : !me
            ? <Button onClick={() => open(<LoginDialog />)}>로그인</Button>
            : canManageMembers(me) ? <Directory key={me.id} me={me} />
                : <p>임원진과 최고 관리자만 접근할 수 있어요.</p>}
    </section>;
}

function Directory({me}: {me: Member}) {
    const [members, setMembers] = useState<Member[]>();
    const [query, setQuery] = useState('');
    const [pending, setPending] = useState(true);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');
    const [revision, setRevision] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        request<Member[]>('', {signal: controller.signal}).then(setMembers).catch(() => {
            if (!controller.signal.aborted) setMessage('회원 목록을 불러오지 못했어요. 다시 시도해 주세요.');
        });
        return () => controller.abort();
    }, [revision]);

    async function save(member: Member, form?: FormData) {
        const serviceRoles = Object.fromEntries(Object.keys(serviceLabels)
            .filter(key => form?.get(key)).map(key => [key, form?.get(key)]));
        setBusy(true);
        try {
            const updated = await request<Member>('/' + member.id + (form ? '/roles' : '/approve'), form ? {
                method: 'PUT', headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({globalRole: form.get('globalRole'), serviceRoles}),
            } : {method: 'POST'});
            setMembers(list => list?.map(item => item.id === updated.id ? updated : item));
            setMessage(form ? updated.name + ' 님의 권한을 저장했어요.' : updated.name + ' 님을 승인했어요.');
        } catch {
            setMessage('변경을 저장하지 못했어요. 로그인 상태와 권한을 확인해 주세요.');
        } finally {
            setBusy(false);
        }
    }

    const count = members?.filter(m => m.status === 'PENDING').length ?? 0;
    const visible = members?.filter(m => pending === (m.status === 'PENDING') &&
        (m.name + ' ' + m.loginId).toLowerCase().includes(query.trim().toLowerCase()));
    return <>
        <div className="member-tools">
            {[true, false].map(value => <Button key={String(value)} aria-pressed={pending === value}
                className={pending === value ? 'mint' : ''} onClick={() => setPending(value)}>
                {value ? '승인 대기 ' + count : '승인 완료 ' + ((members?.length ?? 0) - count)}
            </Button>)}
            <input type="search" aria-label="회원 검색" placeholder="이름 또는 회원 ID" value={query}
                onChange={event => setQuery(event.target.value)} />
            <Button disabled={busy} onClick={() => {setMessage(''); setRevision(n => n + 1);}}>새로고침</Button>
        </div>
        <p role="status">{message || (!members ? '목록을 불러오는 중…' : !visible?.length ? '해당하는 회원이 없어요.' : '')}</p>
        {visible?.map(member => <article key={member.id}>
            <div className="member-line">
                <div><h3>{member.name}</h3><span className="muted">{member.loginId}</span></div>
                {pending ? <Button className="mint" disabled={busy} onClick={() => save(member)}>회원 승인</Button>
                    : <span className="badge">{roleLabels[member.globalRole]}</span>}
            </div>
            {!pending && me.globalRole === 'SUPER_ADMIN' && me.id !== member.id &&
                <details key={JSON.stringify(member)}>
                    <summary>권한 관리</summary>
                    <form onSubmit={(event: FormEvent<HTMLFormElement>) => {
                        event.preventDefault();
                        const form = new FormData(event.currentTarget);
                        if (form.get('globalRole') === 'SUPER_ADMIN' && member.globalRole !== 'SUPER_ADMIN' &&
                            !window.confirm(member.name + ' 님에게 전체 시스템 관리 권한을 부여할까요?')) return;
                        void save(member, form);
                    }}>
                        <label>전역 역할<select name="globalRole" defaultValue={member.globalRole}>
                            {(['MEMBER', 'EXECUTIVE', 'SUPER_ADMIN'] as const).map(role =>
                                <option key={role} value={role}>{roleLabels[role]}</option>)}
                        </select></label>
                        {(Object.keys(serviceLabels) as (keyof typeof serviceLabels)[]).map(key =>
                            <label key={key}>{serviceLabels[key]}
                                <select name={key} defaultValue={member.serviceRoles[key] ?? ''}>
                                    <option value="">권한 없음</option>
                                    <option value="SERVICE_OPERATOR">서비스 운영자</option>
                                    <option value="SERVICE_ADMIN">서비스 관리자</option>
                                </select>
                            </label>)}
                        <Button className="mint" disabled={busy}>변경 저장</Button>
                    </form>
                </details>}
        </article>)}
    </>;
}
