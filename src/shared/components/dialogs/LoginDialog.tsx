import {authBase} from '../../auth';
import {Button} from '../Button';

const messages: Record<string, string> = {
    ACCESS_DENIED: 'Google 로그인을 취소했어요.',
    STATE_MISMATCH: '로그인 요청이 만료됐어요. 다시 시도해 주세요.',
    OIDC_UNAVAILABLE: 'Google 로그인에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.'
};

export function LoginDialog({error, returnTo}: {error?: string | null; returnTo?: string | null}) {
    const destination = returnTo ?? (location.pathname + location.search + location.hash);
    const query = new URLSearchParams({returnTo: destination});
    const message = error && Object.hasOwn(messages, error) ? messages[error] : '로그인에 실패했어요. 다시 시도해 주세요.';
    return (
        <>
            <span className="eyebrow pixel">HAEDAL</span>
            <h2>해달 로그인</h2>
            {error && <p role="alert">{message}</p>}
            <p>처음 로그인하면 운영진의 승인 후 부원 전용 기능을 이용할 수 있어요.</p>
            <Button className="mint" onClick={() => location.assign(`${authBase}/login?${query}`)}>Google로 로그인</Button>
        </>
    );
}
