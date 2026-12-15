import {useEffect, useState, type ReactNode} from 'react';
import {AuthContext, authBase, type Member} from '../auth';

export function AuthProvider({children}: {children: ReactNode}) {
    const [member, setMember] = useState<Member | null | undefined>();
    useEffect(() => {
        const controller = new AbortController();
        async function refresh() {
            try {
                const response = await fetch(authBase + '/me', {
                    credentials: 'include', cache: 'no-store', signal: controller.signal
                });
                if (response.ok) setMember(await response.json());
                else setMember(null);
            } catch {
                if (!controller.signal.aborted) setMember(null);
            }
        }
        void refresh();
        window.addEventListener('focus', refresh);
        return () => {
            controller.abort();
            window.removeEventListener('focus', refresh);
        };
    }, []);

    return <AuthContext.Provider value={member}>{children}</AuthContext.Provider>;
}
