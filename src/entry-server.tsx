import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { brand, faq, seo } from './content'

export { brand, faq, seo }
export const render = () => renderToString(<StrictMode><App /></StrictMode>)
