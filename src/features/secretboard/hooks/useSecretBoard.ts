import {useEffect, useState} from 'react'
import {listPosts, type Filter, type Post} from '../api/secretBoardApi'

export function useSecretBoard(filter: Filter, pageSize: number) {
    const [posts, setPosts] = useState<Post[]>([])
    const [cursor, setCursor] = useState('')
    const [next, setNext] = useState<string | null>(null)
    const [attempt, setAttempt] = useState(0)
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

    useEffect(() => {
        const request = new AbortController()
        listPosts(filter, cursor, pageSize, request.signal).then(page => {
            if (request.signal.aborted) return
            setPosts(previous => cursor ? [...previous, ...page.posts] : page.posts)
            setNext(page.next)
            setStatus('ready')
        }).catch(() => {
            if (!request.signal.aborted) setStatus('error')
        })
        return () => request.abort()
    }, [filter, cursor, attempt, pageSize])

    function loadMore() {
        if (!next) return
        setStatus('loading')
        setCursor(next)
    }

    function retry() {
        setStatus('loading')
        setAttempt(value => value + 1)
    }

    function updateCount(id: number, count: number) {
        setPosts(previous => previous.map(post => post.id === id ? {...post, comment_count: count} : post))
    }

    return {posts, next, status, loadMore, retry, updateCount}
}
