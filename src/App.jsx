import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import BottomNav from './components/BottomNav'
import Header from './components/Header'
import HomeView from './components/HomeView'
import ResourceTabView from './components/ResourceTabView'
import UpdatesView from './components/UpdatesView'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [updateCategory, setUpdateCategory] = useState('all')

  function handleSelectTab(tabId) {
    setActiveTab(tabId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleOpenUpdateCategory(category) {
    setUpdateCategory(category)
    setActiveTab('updates')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <ThemeProvider>
      <div className="min-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] transition-colors duration-200">
        <Header activeTab={activeTab} onSelectTab={handleSelectTab} />

        <main className="mx-auto max-w-5xl px-4 pt-4 pb-24 sm:px-6 md:pb-10">
          {activeTab === 'home' && (
            <HomeView
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectTab={handleSelectTab}
              onOpenUpdateCategory={handleOpenUpdateCategory}
            />
          )}

          {(activeTab === 'notes' || activeTab === 'pyqs' || activeTab === 'lectures') && (
            <ResourceTabView tabId={activeTab} />
          )}

          {activeTab === 'updates' && (
            <UpdatesView
              activeCategory={updateCategory}
              onSelectCategory={setUpdateCategory}
            />
          )}
        </main>

        <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
      </div>
    </ThemeProvider>
  )
}
