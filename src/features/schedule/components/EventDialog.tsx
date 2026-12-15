import {Button} from '../../../shared/components/Button';
import {Input, Select, Textarea} from '../../../shared/components/FormFields';
import {useState, type FormEvent} from 'react';
import {useModal} from '../../../shared/hooks/useModal';
import {categories, type Category, type EventDraft, type ScheduleEvent} from '../data/events';

interface Props {
    day: string;
    event?: ScheduleEvent;
    onCommit: (next: EventDraft | null) => Promise<void>;
}

export function EventDialog({day, event, onCommit}: Props) {
    const {close} = useModal();
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState('');
    const [date, setDate] = useState(event?.date ?? day);
    const [through, setThrough] = useState(event?.through ?? '');
    const [start, setStart] = useState(event?.start ?? '');

    const [saving, setSaving] = useState(false);
    async function commit(next: EventDraft | null) {
        if (saving) return;
        setSaving(true);
        try {
            await onCommit(next);
            close();
        } catch {
            setError('일정을 저장할 수 없어요. 로그인 상태와 편집 권한을 확인해 주세요.');
            setSaving(false);
        }
    }

    function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const value = (key: string) => String(data.get(key) ?? '').trim();
        if (!value('title')) return setError('일정 이름을 입력해 주세요.');
        if (value('end') && (!start || ((!through || through === date) && value('end') <= start))) {
            return setError('시작 시간과 종료 시간을 확인해 주세요.');
        }
        commit({
            title: value('title'), category: value('category') as Category,
            date, through: through || undefined, start: start || undefined, end: value('end') || undefined,
            description: value('description') || undefined,
        });
    }

    return <div className="schedule-editor">
        <h2>{deleting ? '일정 삭제' : event ? '일정 편집' : '일정 추가'}</h2>
        {deleting && event && <>
            <p>‘{event.title}’ 일정을 삭제할까요?</p>
            <div className="editor-actions">
                <Button onClick={() => {setDeleting(false); setError('');}}>돌아가기</Button>
                <Button disabled={saving} className="delete-confirm" onClick={() => commit(null)}>삭제하기</Button>
            </div>
        </>}
        <form onSubmit={submit} hidden={deleting}>
            <label>일정 이름<Input name="title" defaultValue={event?.title} required maxLength={120}/></label>
            <label>카테고리<Select name="category" defaultValue={event?.category ?? 'club'}>
                {Object.entries(categories).map(([kind, label]) => <option key={kind} value={kind}>{label}</option>)}
            </Select></label>
            <div className="editor-pair">
                <label>시작일<Input type="date" name="date" value={date} required onChange={e => setDate(e.target.value)}/></label>
                <label>종료일 (선택)<Input type="date" name="through" min={date} value={through} onChange={e => setThrough(e.target.value)}/></label>
                <label>시작 시간 (선택)<Input type="time" name="start" value={start} onChange={e => setStart(e.target.value)}/></label>
                <label>종료 시간 (선택)<Input type="time" name="end" defaultValue={event?.end}/></label>
            </div>
            <label>설명 (선택)<Textarea name="description" rows={2} maxLength={5000} defaultValue={event?.description}/></label>
            <div className="editor-actions">
                {event && <button type="button" className="editor-delete" onClick={() => {setDeleting(true); setError('');}}>일정 삭제</button>}
                <Button type="button" onClick={close}>취소</Button>
                <Button disabled={saving} type="submit" className="primary">{event ? '수정 저장' : '추가하기'}</Button>
            </div>
        </form>
        {error && <p role="alert">{error}</p>}
    </div>;
}
