import {apiBase} from '../../../shared/auth'

export const categories = ['자유', '제안', '질문'] as const
export type Category = typeof categories[number]
export type Filter = Category | '전체'

export interface Draft {
    title: string
    body: string
    category: Category
}

export interface Post extends Draft {
    comment_count: number
    id: number
    created_at: string
}

const endpoint = apiBase + '/secretboard/'

export async function listPosts(filter: Filter, cursor: string, pageSize: number, signal: AbortSignal) {
    const url = new URL(endpoint, window.location.origin)
    url.searchParams.set('page_size', String(pageSize))
    if (filter !== '전체') url.searchParams.set('category', filter)
    if (cursor) url.searchParams.set('cursor', cursor)
    const response = await fetch(url, {signal, credentials: 'include'})
    if (!response.ok) throw new Error('목록을 불러오지 못했어요.')
    const page: {results: Post[], next: string | null} = await response.json()
    return {posts: page.results, next: page.next && new URL(page.next).searchParams.get('cursor')}
}

export async function publishPost(draft: Draft): Promise<Post> {
    const response = await fetch(endpoint, {
        method: 'POST', credentials: 'include',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(draft),
    })
    if (!response.ok) throw new Error('게시하지 못했어요.')
    return response.json()
}

export interface BoardComment {
    id: number
    body: string
    created_at: string
}

export async function listComments(id: number, signal: AbortSignal): Promise<BoardComment[]> {
    const response = await fetch(endpoint + id + '/comments/', {signal, credentials: 'include'})
    if (!response.ok) throw new Error('댓글을 불러오지 못했어요.')
    return response.json()
}

export async function publishComment(id: number, body: string): Promise<BoardComment> {
    const response = await fetch(endpoint + id + '/comments/', {
        method: 'POST', credentials: 'include',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({body}),
    })
    if (!response.ok) throw new Error('댓글을 등록하지 못했어요.')
    return response.json()
}

export const dateFormat = new Intl.DateTimeFormat('ko-KR', {dateStyle: 'medium', timeZone: 'Asia/Seoul'})
