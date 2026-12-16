import { useEffect, useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { useSavedItems } from './hooks/useSavedItems'
import AboutShareModal from './components/AboutShareModal'
import BottomNav from './components/BottomNav'
import Header from './components/Header'
import HomeView from './components/HomeView'
import LecturesView from './components/LecturesView'
import ResourceTabView from './components/ResourceTabView'
import UpdatesView from './components/UpdatesView'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [updateCategory, setUpdateCategory] = useState('all')
  const [selectedUpdate, setSelectedUpdate] = useState(null)
  const [selectedStudyItem, setSelectedStudyItem] = useState(null)
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const [installPromptEvent, setInstallPromptEvent] = useState(null)

  const { isSaved, toggleSaved } = useSavedItems()

  useEffect(() => {
    function handleBeforeInstallPrompt(event) {
      event.preventDefault()
      setInstallPromptEvent(event)
    }
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    return () =>
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
  }, [])

  async function handleInstallApp() {
    if (!installPromptEvent) return
    installPromptEvent.prompt()
    try {
      await installPromptEvent.userChoice
    } finally {
      setInstallPromptEvent(null)
    }
  }

  function handleSelectTab(tabId) {
    setActiveTab(tabId)
    if (tabId !== 'updates') {
      setSelectedUpdate(null)
    }
    if (tabId !== 'notes' && tabId !== 'pyqs') {
      setSelectedStudyItem(null)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleOpenUpdateCategory(category) {
    setUpdateCategory(category)
    setSelectedUpdate(null)
    setSelectedStudyItem(null)
    setActiveTab('updates')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleOpenUpdateItem(item) {
    setUpdateCategory(item.category)
    setSelectedUpdate(item)
    setSelectedStudyItem(null)
    setActiveTab('updates')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleOpenStudyItem(item) {
    setSelectedUpdate(null)
    setSelectedStudyItem(item)
    setActiveTab(item.type === 'pyq' ? 'pyqs' : 'notes')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <ThemeProvider>
      <div className="min-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] transition-colors duration-200">
        <Header
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onOpenAbout={() => setIsAboutOpen(true)}
        />

        <main className="mx-auto max-w-5xl px-4 pt-4 pb-24 sm:px-6 md:pb-10">
          {activeTab === 'home' && (
            <HomeView
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectTab={handleSelectTab}
              onOpenUpdateCategory={handleOpenUpdateCategory}
              onOpenUpdateItem={handleOpenUpdateItem}
              onOpenStudyItem={handleOpenStudyItem}
              onOpenAbout={() => setIsAboutOpen(true)}
            />
          )}

          {(activeTab === 'notes' || activeTab === 'pyqs') && (
            <ResourceTabView
              tabId={activeTab}
              isSaved={isSaved}
              onToggleSave={toggleSaved}
              selectedStudyItem={selectedStudyItem}
              onSelectStudyItem={setSelectedStudyItem}
            />
          )}

          {activeTab === 'updates' && (
            <UpdatesView
              activeCategory={updateCategory}
              onSelectCategory={setUpdateCategory}
              selectedUpdate={selectedUpdate}
              onSelectUpdate={setSelectedUpdate}
            />
          )}

          {activeTab === 'lectures' && (
            <LecturesView
              onOpenStudyItem={handleOpenStudyItem}
              onSelectTab={handleSelectTab}
            />
          )}
        </main>

        <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />

        <AboutShareModal
          isOpen={isAboutOpen}
          onClose={() => setIsAboutOpen(false)}
          canInstall={Boolean(installPromptEvent)}
          onInstallApp={handleInstallApp}
        />
      </div>
    </ThemeProvider>
  )
}
