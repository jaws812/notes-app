import Field from "@/shared/ui/Field";
import {
  useNotesActions, useNotesData
} from "@/entities/note";
import type {InputEvent, SubmitEvent} from "react";

interface SearchNoteFromProps {
  css: Record<string, string>;
}

const SearchNoteFrom = (props: SearchNoteFromProps) => {
  const {
    css,
  } = props

  const {
    setSearchQuery,
  } = useNotesActions()

  const {
    searchQuery,
  } = useNotesData()

  return (
    <form
      className={css.form}
      onSubmit={(event: SubmitEvent<HTMLFormElement>) => event.preventDefault()}
    >
      <Field
        className={css.field}
        id="search-note"
        type="text"
        label="Поиск по заметкам"
        value={searchQuery}
        onInput={(event: InputEvent<HTMLInputElement | HTMLTextAreaElement>) =>
          setSearchQuery(event.currentTarget.value)
        }
      />
    </form>
  )
}

export default SearchNoteFrom