import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  Download,
  HeartHandshake,
  Share2,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react'
import { copyTextToClipboard } from '../utils/studyHelpers'
import Toast from './Toast'

const HIGHLIGHTS = [
  'ABVMU, KGMU & UPSMF aligned Free Notes & Solved PYQs',
  'Offline Bookmarks & Distraction-Free Reader (A- / A / A+)',
  'UP CNET Counseling, UP Scholarship, Results & Admissions Hub',
  'Light, Dark & AMOLED Black themes + Installable Mobile App',
]

function buildWhatsAppShareText(appUrl) {
  return [
    '*UP Nursing Hub* (100% Free & Ad-Free)',
    'One-stop study & updates app for UP Nursing students (B.Sc. Nursing, GNM, ANM & Post Basic):',
    '- Free ABVMU & KGMU Notes + Solved PYQs',
    '- UP CNET Counseling, UP Scholarship & Exam Results',
    '- Offline Reading + AMOLED Dark Mode',
    '',
    `Open & Install: ${appUrl}`,
  ].join('\n')
}

export default function AboutShareModal({
  isOpen,
  onClose,
  canInstall,
  onInstallApp,
}) {
  const [toastMessage, setToastMessage] = useState('')
  const toastTimerRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  function showToast(message) {
    setToastMessage(message)
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('')
    }, 3400)
  }

  async function handleShare() {
    const appUrl = typeof window !== 'undefined' ? window.location.origin : ''
    const shareText = buildWhatsAppShareText(appUrl)

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'UP Nursing Hub — Free Notes, PYQs & Updates',
          text: shareText,
          url: appUrl,
        })
        showToast('Thanks for sharing UP Nursing Hub!')
        return
      } catch (err) {
        if (err?.name === 'AbortError') return
      }
    }

    const copied = await copyTextToClipboard(shareText)
    showToast(
      copied
        ? 'Share message copied — paste it in your WhatsApp nursing group!'
        : 'Unable to copy share message — please copy the page link'
    )
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-share-title"
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="app-surface relative z-10 flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border shadow-2xl sm:max-w-lg sm:rounded-3xl">
        {/* Mobile drawer handle */}
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] px-5 pt-3 pb-4 sm:pt-5">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs"
              aria-hidden="true"
            >
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2
                  id="about-share-title"
                  className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg"
                >
                  About UP Nursing Hub
                </h2>
                <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent-text)]">
                  v1.0
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                100% Free &bull; Ad-Free &bull; Built for UP Nursing Students
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close About and Share dialog"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <div className="app-surface-muted flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
            <p>
              <strong className="font-semibold text-[var(--text-primary)]">
                100% Free &bull; Ad-Free &bull; Built for UP Nursing Students.
              </strong>{' '}
              Designed so B.Sc. Nursing, GNM, ANM, and Post Basic students across Uttar Pradesh
              can revise faster without pop-ups or clutter.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
              What&apos;s Included in v1.0
            </h3>
            <ul className="mt-2.5 space-y-2">
              {HIGHLIGHTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Install PWA Tip or Direct Button */}
          <div className="app-surface-muted rounded-2xl border p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                <div>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    Install on Mobile Home Screen
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                    {canInstall
                      ? 'Install UP Nursing Hub for instant app launch and offline cached access.'
                      : 'On Android Chrome tap Menu -> "Add to Home screen". On iPhone Safari tap Share -> "Add to Home Screen".'}
                  </p>
                </div>
              </div>

              {canInstall && (
                <button
                  type="button"
                  onClick={onInstallApp}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-xs font-semibold text-[var(--accent-text)] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Install</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Share CTA Footer */}
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 pb-safe">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700 sm:text-sm cursor-pointer"
          >
            <Share2 className="h-4 w-4" />
            <span>Share with Nursing Groups</span>
          </button>
        </div>
      </div>

      <Toast message={toastMessage} />
    </div>
  )
}
