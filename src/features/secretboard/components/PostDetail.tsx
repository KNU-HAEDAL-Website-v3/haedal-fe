import {Textarea} from '../../../shared/components/FormFields';
import {useEffect, useState, type FormEvent} from 'react'
import {dateFormat, listComments, publishComment, type BoardComment, type Post} from '../api/secretBoardApi'

interface Props {
    post: Post
    onCount: (id: number, count: number) => void
}

export default function PostDetail({post, onCount}: Props) {
    const [comments, setComments] = useState<BoardComment[]>([])
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
    const [attempt, setAttempt] = useState(0)
    const [body, setBody] = useState('')
    const [saving, setSaving] = useState(false)
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        const request = new AbortController()
        listComments(post.id, request.signal).then(items => {
            if (request.signal.aborted) return
            setComments(items)
            onCount(post.id, items.length)
            setStatus('ready')
        }).catch(() => {
            if (!request.signal.aborted) setStatus('error')
        })
        return () => request.abort()
    }, [post.id, onCount, attempt])

    async function submit(event: FormEvent) {
        event.preventDefault()
        if (saving || !body.trim()) return
        setSaving(true)
        setFailed(false)
        try {
            const comment = await publishComment(post.id, body.trim())
            setComments(previous => [...previous, comment])
            onCount(post.id, comments.length + 1)
            setBody('')
            setStatus('loading')
            setAttempt(value => value + 1)
        } catch {
            setFailed(true)
        } finally {
            setSaving(false)
        }
    }

    return <article className="pond-detail">
        <span className="pond-tag">{post.category}</span>
        <h2>{post.title}</h2>
        <small>익명 · <time dateTime={post.created_at}>{dateFormat.format(new Date(post.created_at))}</time></small>
        <p className="pond-body">{post.body}</p>
        <hr />
        <h3>댓글 {status === 'ready' ? comments.length : ''}</h3>
        {status === 'loading' && <p role="status">댓글을 불러오는 중…</p>}
        {status === 'error' && <p role="alert">댓글을 불러오지 못했어요. <button className="pond-link" onClick={() => {
            setStatus('loading')
            setAttempt(value => value + 1)
        }}>다시 시도</button></p>}
        {status === 'ready' && !comments.length && <p>아직 댓글이 없어요.</p>}
        <ol className="pond-comments">{comments.map(comment => <li key={comment.id}>
            <small>익명 · <time dateTime={comment.created_at}>{dateFormat.format(new Date(comment.created_at))}</time></small>
            <p>{comment.body}</p>
        </li>)}</ol>
        <form className="pond-form" onSubmit={submit}>
            <label>익명 댓글<Textarea required maxLength={500} rows={2} value={body} disabled={saving}
                onChange={event => setBody(event.target.value)} /></label>
            {failed && <p role="alert">댓글을 등록하지 못했어요. 다시 시도해 주세요.</p>}
            <button className="pond-action" disabled={status !== 'ready' || saving || !body.trim()}>{saving ? '등록 중…' : '댓글 등록'}</button>
        </form>
    </article>
}
