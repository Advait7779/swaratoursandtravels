import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { normalizePathname, renderAppMarkup } from './App'
import './styles.css'

const pathname = normalizePathname(window.location.pathname)
const rootEl = document.getElementById('root')
const appMarkup = renderAppMarkup(pathname)

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, appMarkup)
} else {
  createRoot(rootEl).render(appMarkup)
}
