import Router from "./routing/Router";
import NotesPage from "@/pages/NotesPage";
import NotePage from "@/pages/NotePage";
import './styles'
import type {RouteComponent} from "@/app/routing/types";

const App = () => {
  const routes: Record<string, RouteComponent> = {
    '/': NotesPage,
    '/notes/:id': ({params}) => {
      const id = params.id

      if (typeof id !== 'string') {
        return <div>Страница не найдена</div>
      }

      return <NotePage params={{id}} />
    },
    '*': () => <div>Страница не найдена</div>,
  }
  return (
    <Router routes={routes} />
  )
}

export default App