import { useState } from 'react'
import './Newsletter.css'

function Newsletter() {
    const [email, setEmail] = useState('')
    const [honeypot, setHoneypot] = useState('')
    const [challenge, setChallenge] = useState(() => {
        const a = Math.floor(Math.random() * 8) + 2
        const b = Math.floor(Math.random() * 8) + 1
        return { a, b }
    })
    const [captchaAnswer, setCaptchaAnswer] = useState('')
    const [captchaError, setCaptchaError] = useState('')
    const [subscribed, setSubscribed] = useState(false)

    const refreshChallenge = () => {
        setChallenge({
            a: Math.floor(Math.random() * 8) + 2,
            b: Math.floor(Math.random() * 8) + 1,
        })
        setCaptchaAnswer('')
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Silently block bots filling hidden honeypot field
        if (honeypot.trim() !== '') return

        if (parseInt(captchaAnswer.trim(), 10) !== challenge.a + challenge.b) {
            setCaptchaError('Incorrect verification answer. Please try again.')
            refreshChallenge()
            return
        }

        setCaptchaError('')
        if (email) {
            setSubscribed(true)
            setTimeout(() => {
                setEmail('')
                refreshChallenge()
                setSubscribed(false)
            }, 3000)
        }
    }

    return (
        <section className="newsletter-section">
            <div className="container">
                <div className="newsletter-content reveal">
                    <div className="newsletter-text">
                        <h2 className="newsletter-title">
                            Stay in the <span className="text-gradient-cyan">loop</span>
                        </h2>
                        <p className="newsletter-description">
                            Get the latest updates, tips, and exclusive offers delivered to your inbox.
                        </p>
                    </div>

                    <form className="newsletter-form" onSubmit={handleSubmit}>
                        {!subscribed ? (
                            <>
                                {/* Honeypot field for bot protection */}
                                <input
                                    type="text"
                                    name="website"
                                    value={honeypot}
                                    onChange={(e) => setHoneypot(e.target.value)}
                                    tabIndex={-1}
                                    autoComplete="off"
                                    aria-hidden="true"
                                    style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                                />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="newsletter-input"
                                />
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    placeholder={`Human check: ${challenge.a} + ${challenge.b} = ?`}
                                    value={captchaAnswer}
                                    onChange={(e) => setCaptchaAnswer(e.target.value)}
                                    required
                                    className="newsletter-input"
                                    style={{ maxWidth: '210px' }}
                                    aria-label="Human verification math question"
                                />
                                <button type="submit" className="btn btn-primary">
                                    Subscribe
                                </button>
                                {captchaError && (
                                    <p style={{ color: '#f87171', fontSize: '0.85rem', width: '100%', marginTop: '6px' }}>
                                        {captchaError}
                                    </p>
                                )}
                            </>
                        ) : (
                            <div className="success-message">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span>Thanks for subscribing!</span>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Newsletter
