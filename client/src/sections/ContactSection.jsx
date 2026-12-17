import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { EditorialButton } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { SITE_CONFIG } from '@/config/site'
import { resetContactState, submitContactInquiry } from '@/store/slices/contactSlice'

export function ContactSection() {
  const dispatch = useDispatch()
  const { status, error } = useSelector((state) => state.contact)
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [validationError, setValidationError] = useState('')
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopied(true)
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (validationError) setValidationError('')
    if (status === 'succeeded' || status === 'failed') {
      dispatch(resetContactState())
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const trimmedName = formData.name.trim()
    const trimmedEmail = formData.email.trim()
    const trimmedMessage = formData.message.trim()

    if (!trimmedName || !trimmedEmail || trimmedMessage.length < 10) {
      setValidationError(
        'Please provide your name, a valid email, and a message of at least 10 characters.',
      )
      return
    }

    const result = await dispatch(
      submitContactInquiry({
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      }),
    )

    if (submitContactInquiry.fulfilled.match(result)) {
      setFormData({ name: '', email: '', message: '' })
    }
  }

  return (
    <section id="contact" className="relative bg-blush py-20 lg:py-28">
      <div className="sonder-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <div>
              <p className="sonder-eyebrow text-burgundy">Get in Touch</p>
              <h2 className="mt-2 font-serif text-4xl font-bold tracking-tight text-forest-deep sm:text-6xl">
                Let&apos;s Build Intelligent Systems Together.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-forest-deep/80 sm:text-base">
                {SITE_CONFIG.availability}. Reach out directly or send a project inquiry.
              </p>
            </div>

            <div className="sonder-tarot-card space-y-4 p-5">
              <p className="sonder-eyebrow text-[10px] text-burgundy">Direct Channels</p>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 font-mono text-sm text-forest-deep hover:text-burgundy"
                >
                  <Mail className="h-4 w-4 text-forest" />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                <Tooltip open={copied || undefined}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-forest/25 bg-white px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-forest-deep transition hover:bg-forest hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {copied ? 'Copied to clipboard!' : 'Copy email address'}
                  </TooltipContent>
                </Tooltip>
              </div>

              <p className="inline-flex items-center gap-2 font-mono text-xs text-forest-deep/75">
                <Phone className="h-3.5 w-3.5 text-forest" />
                <span>{SITE_CONFIG.phone} · {SITE_CONFIG.location}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-forest px-5 font-serif text-xs font-bold text-white transition hover:bg-forest-deep"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-sage-border bg-sage px-4 font-serif text-xs font-bold text-forest-deep transition hover:border-forest"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-sage-border bg-sage px-4 font-serif text-xs font-bold text-forest-deep transition hover:border-forest"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="sonder-tarot-card p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-bold text-forest-deep">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-forest-deep/70">
                Submits through Axios to <code className="font-mono text-forest">/api/contact</code> when the backend API is running.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5 text-xs font-semibold uppercase tracking-wider text-forest-deep/80">
                    <span>Name</span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Recruiter or Engineer name"
                      className="w-full rounded-xl border border-sage-border bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-forest-deep placeholder:text-forest-deep/45 focus:border-forest focus:outline-none"
                    />
                  </label>

                  <label className="space-y-1.5 text-xs font-semibold uppercase tracking-wider text-forest-deep/80">
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-sage-border bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-forest-deep placeholder:text-forest-deep/45 focus:border-forest focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5 text-xs font-semibold uppercase tracking-wider text-forest-deep/80">
                  <span>Message</span>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share role details, Gen AI project scope, or interview scheduling..."
                    className="w-full resize-y rounded-xl border border-sage-border bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-forest-deep placeholder:text-forest-deep/45 focus:border-forest focus:outline-none"
                  />
                </label>

                {validationError ? (
                  <p role="alert" className="text-xs font-medium text-burgundy">
                    {validationError}
                  </p>
                ) : null}

                {status === 'failed' && error ? (
                  <p role="alert" className="text-xs text-burgundy">
                    {error} You can email directly at{' '}
                    <a href={`mailto:${SITE_CONFIG.email}`} className="underline">
                      {SITE_CONFIG.email}
                    </a>
                    .
                  </p>
                ) : null}

                {status === 'succeeded' ? (
                  <p role="status" className="text-xs font-semibold text-forest">
                    Inquiry received! Thank you for reaching out.
                  </p>
                ) : null}

                <EditorialButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="text-white"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Inquiry'}</span>
                </EditorialButton>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
