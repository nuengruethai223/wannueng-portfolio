import { useState } from 'react'
import './App.css'
import { HomePage } from './modules/home/pages/HomePage'
import { NameRandomPage } from './modules/name/pages/NameRandomPage'
import { ThaiIdRandomPage } from './modules/id/pages/ThaiIdRandomPage'
import { AppHeader } from './modules/layout/components/AppHeader'
import { PageFooter } from './modules/layout/components/PageFooter'
import type { AppPage } from './modules/common/types'

function App() {
  const [page, setPage] = useState<AppPage>('home')
  const [transitionName, setTransitionName] = useState('slide-forward')
  const [transitionTick, setTransitionTick] = useState(0)

  const goToPage = (nextPage: Exclude<AppPage, 'home'>) => {
    setTransitionName('slide-forward')
    setPage(nextPage)
    setTransitionTick((tick) => tick + 1)
  }

  const goHome = () => {
    setTransitionName('slide-back')
    setPage('home')
    setTransitionTick((tick) => tick + 1)
  }

  let currentPage = <HomePage onSelectPage={goToPage} />

  if (page === 'name') {
    currentPage = <NameRandomPage onBack={goHome} />
  }

  if (page === 'thai-id') {
    currentPage = <ThaiIdRandomPage onBack={goHome} />
  }

  return (
    <div className="app-shell">
      <div className="bg-glow bg-glow-left" aria-hidden="true" />
      <div className="bg-glow bg-glow-right" aria-hidden="true" />
      <AppHeader />
      <main
        key={`${page}-${transitionTick}`}
        className={`page-frame ${transitionName}`}
      >
        {currentPage}
      </main>
      <PageFooter />
    </div>
  )
}

export default App
