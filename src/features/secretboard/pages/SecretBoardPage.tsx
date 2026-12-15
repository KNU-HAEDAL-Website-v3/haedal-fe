import {useAuth} from '../../../shared/auth'
import {Input, Select, Textarea} from '../../../shared/components/FormFields';
import {useEffect, useState, useSyncExternalStore, type FormEvent} from 'react'
import {useModal} from '../../../shared/hooks/useModal'
import {categories, publishPost, type Category, type Filter} from '../api/secretBoardApi'
import PostDetail from '../components/PostDetail'
import {useSecretBoard} from '../hooks/useSecretBoard'
import '../styles/secretboard.css'

const filters: Filter[] = ['전체', ...categories]

function watchWidth(onResize: () => void) {
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
}

function boardColumns() {
    if (window.matchMedia('(min-width: 960px)').matches) return 3
    if (window.matchMedia('(min-width: 640px)').matches) return 2
    return 1
}

function Composer({initial, onPublish}: {initial: Category, onPublish: () => void}) {
    const [category, setCategory] = useState(initial)
    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState(false)
    const {close} = useModal()

    async function submit(event: FormEvent) {
        event.preventDefault()
        if (saving || !title.trim() || !body.trim()) return
        setSaving(true)
        setError(false)
        try {
            await publishPost({category, title: title.trim(), body: body.trim()})
        } catch {
            setError(true)
            setSaving(false)
            return
        }
        onPublish()
        close()
    }

    return <form className="pond-form" onSubmit={submit}>
        <h2>이야기 쓰기</h2>
        <label>분류<Select value={category} onChange={event => setCategory(event.target.value as Category)}>
            {categories.map(name => <option key={name}>{name}</option>)}
        </Select></label>
        <label>제목<Input required maxLength={80} value={title} onChange={event => setTitle(event.target.value)} /></label>
        <label>내용<Textarea required rows={5} maxLength={1000} placeholder="나누고 싶은 이야기를 적어 주세요." value={body} onChange={event => setBody(event.target.value)} /></label>
        {error && <p role="alert">게시하지 못했어요. 잠시 후 다시 시도해 주세요.</p>}
        <button className="pond-action" disabled={saving || !title.trim() || !body.trim()}>{saving ? '게시 중…' : '익명으로 게시'}</button>
    </form>
}

function LoadingNotice() {
    const [visible, setVisible] = useState(false)
    useEffect(() => {
        const timer = window.setTimeout(() => setVisible(true), 300)
        return () => window.clearTimeout(timer)
    }, [])

    return visible ? <p role="status" className="pond-loading">이야기를 불러오는 중…</p> : null
}

function Wall({filter, columns}: {filter: Filter, columns: number}) {
    const {posts, status, next, retry, loadMore, updateCount} = useSecretBoard(filter, 6 * columns)
    const {open} = useModal()
    return <div className="pond-wall" aria-label="이야기 목록">
        <div className="pond-cards" style={{gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`}}>{posts.map(post => <article className="pond-note" data-category={post.category} key={post.id}>
            <span className="pond-tag">{post.category}</span>
            <h2><button className="pond-open" onClick={() => open(<PostDetail post={post} onCount={updateCount} />)}>{post.title}</button></h2>
            <p>{post.body}</p>
            <small>댓글 {post.comment_count}개</small>
        </article>)}</div>
        {status === 'error' && <div role="alert">이야기를 불러오지 못했어요. <button className="pond-link" onClick={retry}>다시 시도</button></div>}
        {status === 'ready' && posts.length === 0 && <div className="pond-empty">
            <span aria-hidden="true" className="pond-paper">✎</span>
            <strong>{filter === '전체' ? '첫 이야기를 기다리고 있어요' : '아직 ' + filter + ' 이야기가 없어요'}</strong>
            <p>이야기 쓰기를 눌러 첫 메모를 남겨 보세요.</p>
        </div>}
        {next && status !== 'error' && <button className="pond-link" disabled={status === 'loading'} onClick={loadMore}>이야기 더 보기</button>}
        {status === 'loading' && <LoadingNotice />}
    </div>
}

export default function SecretBoardPage() {
    const columns = useSyncExternalStore(watchWidth, boardColumns)
    const [filter, setFilter] = useState<Filter>('전체')
    const [revision, setRevision] = useState(0)
    const {open} = useModal()

    const member = useAuth()
    if (member === undefined) return null
    if (member?.status !== 'ACTIVE') return <section className="pond-page">옹달샘은 승인된 회원으로 로그인하면 이용할 수 있어요.</section>

    function compose() {
        open(<Composer initial={filter === '전체' ? '자유' : filter} onPublish={() => {
            setFilter('전체')
            setRevision(value => value + 1)
        }} />)
    }

    return <section className="pond-page" aria-label="옹달샘 익명게시판">
        <div className="pond-tools">
            <div className="pond-tabs" role="group" aria-label="이야기 분류">{filters.map(name =>
                <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
            )}</div>
            <button className="pond-action" onClick={compose}><b aria-hidden="true">＋</b> 이야기 쓰기</button>
        </div>
        <Wall key={`${filter}-${revision}-${columns}`} filter={filter} columns={columns} />
    </section>
}
