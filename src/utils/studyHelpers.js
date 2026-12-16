import { COURSE_FULL_NAMES } from '../data/studyData'

export function buildAskAiPrompt(item) {
  const fullCourse = COURSE_FULL_NAMES[item.course] || item.course
  const resourceType = item.type === 'pyq' ? 'Previous Year Question Paper (PYQ)' : 'Exam Study Notes'

  return [
    `I am an Uttar Pradesh Nursing student (${fullCourse}, ${item.term}) preparing under the ${item.pattern} syllabus.`,
    `Please help me master the ${resourceType} topic:`,
    `- Topic: ${item.title}`,
    `- Subject: ${item.subject}`,
    ``,
    `Please explain the high-yield concepts clearly with:`,
    `1. Simple definitions and clinical nursing points`,
    `2. Important normal values, classifications, or nursing care steps`,
    `3. Likely 5-mark / 10-mark university exam questions and MCQs with answers`,
  ].join('\n')
}

export async function copyTextToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy copy fallback
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}
