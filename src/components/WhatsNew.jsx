import React from 'react'
import { Link } from 'react-router-dom'
import './WhatsNew.css'
import { t } from '../utils/i18n'

const RELEASE_FEATURES = [
    {
        icon: 'storefront',
        tone: 'purple',
        tag: 'New Hub',
        title: 'Community Hub & Flea Market',
        description: 'Buy, sell, or give away furniture and room essentials with nearby roommates. Join Public Chat or message sellers 1-on-1.'
    },
    {
        icon: 'auto_awesome',
        tone: 'terracotta',
        tag: 'Gemini AI',
        title: 'AI Smart Category Prediction',
        description: 'Type an expense name and let AI automatically pick the right category while learning your room’s custom preferences.'
    },
    {
        icon: 'receipt_long',
        tone: 'sage',
        tag: 'Trust',
        title: 'Payment Proof & History',
        description: 'Attach payment screenshots or receipts when recording settlements and browse a clear payment history for your room.'
    },
    {
        icon: 'account_balance',
        tone: 'purple',
        tag: 'Clarity',
        title: 'Personal Impact on Every Card',
        description: 'See your exact personal share—what you paid or owe—directly on every expense card without doing mental math.'
    },
    {
        icon: 'download',
        tone: 'sage',
        tag: 'Reports',
        title: 'One-Tap Expense Export',
        description: 'Export your room’s expense breakdown whenever you need clean records for monthly reviews or move-out settlements.'
    },
    {
        icon: 'bolt',
        tone: 'terracotta',
        tag: 'Speed',
        title: 'Offline-First Speed & Phone Sign-In',
        description: 'Instant local caching for rooms, expenses, and images, paired with a smoother phone sign-in and onboarding flow.'
    }
]

function WhatsNew() {
    return (
        <section id="whats-new" className="whats-new-section">
            <div className="container">
                <div className="whats-new-header reveal">
                    <div className="whats-new-badge">
                        <span className="whats-new-dot"></span>
                        <span>{t('JUST RELEASED • VERSION 2.1 ON PLAY STORE')}</span>
                    </div>
                    <h2 className="section-title">{t("What's New in OneRoom 2.1")}</h2>
                    <p className="section-subtitle">
                        {t('Our biggest update yet is live on the Google Play Store—bringing smarter AI expense tracking, a neighborhood Flea Market, and crystal-clear settlements.')}
                    </p>
                </div>

                <div className="whats-new-grid">
                    {RELEASE_FEATURES.map((item) => (
                        <article key={item.title} className={`whats-new-card tone-${item.tone} reveal`}>
                            <div className="whats-new-card-top">
                                <div className={`whats-new-icon icon-${item.tone}`}>
                                    <span className="material-symbols-outlined">{item.icon}</span>
                                </div>
                                <span className={`whats-new-tag tag-${item.tone}`}>{t(item.tag)}</span>
                            </div>
                            <h3>{t(item.title)}</h3>
                            <p>{t(item.description)}</p>
                        </article>
                    ))}
                </div>

                <div className="whats-new-cta bento-shadow reveal">
                    <div className="whats-new-cta-text">
                        <h3>{t('Already using OneRoom? Update to v2.1 today.')}</h3>
                        <p>{t('Get the latest features on Android right now—free for all roommates.')}</p>
                    </div>
                    <div className="whats-new-cta-actions">
                        <a
                            href="https://play.google.com/store/apps/details?id=com.oneroom.app&hl=en"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            <span className="material-symbols-outlined">shop</span>
                            <span>{t('Update on Google Play')}</span>
                        </a>
                        <Link to="/features" className="btn btn-outline">
                            <span>{t('Explore All Features')}</span>
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhatsNew
