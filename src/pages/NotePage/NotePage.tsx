import {useEffect, useState} from "react";
import {
  type NewNote,
  type Note,
  type NotePriority,
  notesAPI
} from "@/entities/note";
import RouterLink from "@/shared/ui/RouterLink";
import Button from "@/shared/ui/Button";
import EditNoteForm from "@/features/edit-note";
import useNotification from "@/shared/utils/useNotification";
import css from "./NotePage.module.scss";
import Notification from "@/shared/ui/Notification";

const textMessages: Record<'edit-error', string> = {
  'edit-error': 'Не удалось отредактировать заметку, проблемы с сервером.',
}

const priorityLabels: Record<NotePriority, string> = {
  low: 'Низкий',
  normal: 'Нормальный',
  high: 'Высокий',
}

interface NotePageProps {
  params: {
    id: string;
  };
}

const NotePage = (props: NotePageProps) => {
  const {params} = props
  const noteId = params.id

  const [note, setNote] = useState<Note | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState<NewNote>({
    title: '',
    content: '',
    isDone: false,
    priority: 'normal',
  })

  const {
    hideNotification,
    showNotification,
    notificationType,
  } = useNotification()

  useEffect(() => {
    notesAPI.getById(noteId)
      .then((noteData) => {
        setNote(noteData)
        setHasError(false)
      })
      .catch(() => {
        setHasError(true)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [noteId]);

  if (isLoading) {
    return <div>Загрузка...</div>
  }

  if (hasError) {
    return <div>Заметка не найдена!</div>
  }


  const onCancel = () => {
    if (isEditing) {
      setDraft({
        title: '',
        content: '',
        isDone: false,
        priority: 'normal',
      })
    } else {
      if (note) {
        setDraft({
          title: note.title,
          content: note.content,
          isDone: note.isDone,
          priority: note.priority,
        })
      }
    }
    setIsEditing(!isEditing)
  }

  const onSave = () => {
    const editNote = {
      title: draft.title,
      content: draft.content,
      isDone: draft.isDone,
      priority: draft.priority,
    }

    const clearEditNoteTitle = editNote.title.trim()
    const isEditNoteTitleEmpty = clearEditNoteTitle.length === 0
    const clearEditNoteContent = editNote.content.trim()
    const isEditNoteContentEmpty = clearEditNoteContent.length === 0

    if (!isEditNoteTitleEmpty && !isEditNoteContentEmpty) {
      if (note) {
        notesAPI.edit(note.id, editNote)
          .then((editedNote) => {
            setNote(editedNote)
            setIsEditing(false)
          })
          .catch(() => {
            showNotification('edit-error')
          })
      }
    }
  }

  return (
    <div className={css.notePage}>
      {!isEditing && note !== null && (
        <>
          <h1 className={css.title}>{note.title}</h1>
          <div>{note.content}</div>
          <div>{note.isDone ? 'Заметка выполнена' : 'Заметка не выполнена'}</div>
          <div className={css.priority}>Приоритет: {priorityLabels[note.priority]}</div>
          <Button onClick={onCancel}>Редактировать заметку</Button>
        </>
      )}
      {isEditing && (
        <>
          <EditNoteForm
            css={css}
            draft={draft}
            setDraft={setDraft}
            onClick={onCancel}
            onSave={onSave}
          />
        </>
      )
      }
      <RouterLink
        className={css.link}
        to={`/`}
      >Вернуться к списку заметок</RouterLink>
      <div role="status">
        {notificationType === 'edit-error' &&
          <Notification
            text={textMessages[notificationType]}
            isErrorMessage={true}
            onClick={hideNotification}
          />}
      </div>
    </div>
  )
}

export default NotePage
