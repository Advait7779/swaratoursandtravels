import { renderToString } from 'react-dom/server'
import { renderAppMarkup } from './App'

export function render(pathname) {
  return renderToString(renderAppMarkup(pathname))
}
