import { Suspense } from 'react'
import { Header, Footer } from './components/Shell'
import { Toaster } from './components/ui'
import { Contact } from './sections/Contact'
import { Faq } from './sections/Faq'
import { Hero } from './sections/Hero'
import { Pain } from './sections/Pain'
import { Process } from './sections/Process'
import { Roi } from './sections/Roi'
import { Simulator } from './sections/Simulator'
import { UseCases } from './sections/UseCases'

// Each section below the fold hydrates as its own short task.
export function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Suspense><Pain /></Suspense>
        <Suspense><Simulator /></Suspense>
        <Suspense><UseCases /></Suspense>
        <Suspense><Roi /></Suspense>
        <Suspense><Process /></Suspense>
        <Suspense><Faq /></Suspense>
        <Suspense><Contact /></Suspense>
      </main>
      <Footer />
      <Toaster />
    </>
  )
}
