import {createContext, useContext} from 'react';

const origin = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:8080' : '');
export const apiBase = origin.replace(/\/$/, '') + '/api';
export const authBase = apiBase + '/auth';

export interface Member {
    id: number;
    globalRole: GlobalRole;
    serviceRoles: Partial<Record<keyof typeof serviceLabels, ServiceRole>>;
    name: string;
    loginId: string;
    status: 'ACTIVE' | 'PENDING';
    avatarUrl: string | null;
}

export const roleLabels = {
    ANONYMOUS: '미로그인',
    UNAPPROVED: '미승인',
    MEMBER: '멤버',
    EXECUTIVE: '임원진',
    SUPER_ADMIN: '최고 관리자',
    SERVICE_ADMIN: '서비스 관리자',
    SERVICE_OPERATOR: '서비스 운영자',
} as const;

export const serviceLabels = {
    ONDAL: 'Ondal',
    RENDAL: 'Rendal',
    SCHEDULE: '일정',
    SECRETBOARD: '옹달샘',
} as const;

type ServiceRole = 'SERVICE_ADMIN' | 'SERVICE_OPERATOR';
type GlobalRole = Exclude<keyof typeof roleLabels, ServiceRole | 'ANONYMOUS'>;

export const AuthContext = createContext<Member | null | undefined>(undefined);
export function useAuth() {
    return useContext(AuthContext);
}

export function canManageMembers(member: Member) {
    return member.globalRole === 'EXECUTIVE' || member.globalRole === 'SUPER_ADMIN';
}
