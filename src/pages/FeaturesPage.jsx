import React, { useState } from 'react'
import FeaturesBento from '../components/FeaturesBento'
import './FeaturesPage.css'
import { t } from '../utils/i18n'

function FeaturesPage() {
    const [showIosPopup, setShowIosPopup] = useState(false)

    const handleIosClick = () => {
        setShowIosPopup(true)
        setTimeout(() => setShowIosPopup(false), 3000)
    }

    return (
        <main className="page-container reveal-on-scroll is-visible">
            {showIosPopup && (
                <div className="ios-popup">
                    <span>🍎</span>
                    <span>{t('Coming Soon ')}</span>
                </div>
            )}
            
            <div className="container">
                {/* Hero Header */}
                <header className="features-page-header">
                    <h1>{t('Harmonious Living,')}<br /><span className="text-gradient">{t('Automated.')}</span></h1>
                    <p>
                        {t('Stop the "social friction" before it starts. OneRoom handles the bills, the chores, and the rules, so you can focus on being great roommates.')}
                    </p>
                </header>

                {/* Primary Bento Features Grid */}
                <FeaturesBento />

                {/* Dynamic Call to Action Block */}
                <section className="features-cta-section bento-shadow">
                    <div className="features-cta-content">
                        <h2>{t('Ready to transform your shared living?')}</h2>
                        <p>{t('Join 50,000+ roommates who have replaced house-group-chat drama with OneRoom harmony.')}</p>
                        <div className="features-cta-buttons">
                            <button className="btn btn-primary" onClick={handleIosClick}>
                                <span>{t('Download for iOS')}</span>
                                <span className="material-symbols-outlined">{t('download')}</span>
                            </button>
                            <a
                                href="https://play.google.com/store/apps/details?id=com.oneroom.app&hl=en"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <button className="btn btn-outline">
                                    <span>{t('Download for Android')}</span>
                                    <span className="material-symbols-outlined">{t('play_circle')}</span>
                                </button>
                            </a>
                        </div>
                    </div>
                </section>

                {/* Secondary details grid */}
                <section className="details-section">
                    <div className="details-grid">
                        <div className="detail-card">
                            <div className="detail-icon-wrapper icon-sage">
                                <span className="material-symbols-outlined">{t('auto_awesome')}</span>
                            </div>
                            <h3>{t('AI Smart Categories')}</h3>
                            <p>{t('Type any expense and our Gemini-powered AI predicts the category automatically while learning your room’s custom overrides.')}</p>
                        </div>
                        <div className="detail-card">
                            <div className="detail-icon-wrapper icon-terracotta">
                                <span className="material-symbols-outlined">{t('storefront')}</span>
                            </div>
                            <h3>{t('Community Hub & Flea Market')}</h3>
                            <p>{t('Buy, sell, or give away furniture and essentials to nearby roommates, join Public Chat, and message sellers 1-on-1.')}</p>
                        </div>
                        <div className="detail-card">
                            <div className="detail-icon-wrapper icon-purple">
                                <span className="material-symbols-outlined">{t('verified')}</span>
                            </div>
                            <h3>{t('Payment Proof & Personal Impact')}</h3>
                            <p>{t('See your exact share on every expense card, upload settlement proof screenshots, and browse full payment history.')}</p>
                        </div>
                        <div className="detail-card">
                            <div className="detail-icon-wrapper icon-sage">
                                <span className="material-symbols-outlined">{t('download')}</span>
                            </div>
                            <h3>{t('Expense Export & Offline Speed')}</h3>
                            <p>{t('Export clean room expense reports anytime, backed by offline-first local caching and faster image loading.')}</p>
                        </div>
                        <div className="detail-card">
                            <div className="detail-icon-wrapper icon-terracotta">
                                <span className="material-symbols-outlined">{t('autorenew')}</span>
                            </div>
                            <h3>{t('Task Rotation & Quiet Nudges')}</h3>
                            <p>{t('Automatically rotate cooking, cleaning, and trash runs fairly—with gentle neutral reminders instead of awkward texts.')}</p>
                        </div>
                        <div className="detail-card">
                            <div className="detail-icon-wrapper icon-purple">
                                <span className="material-symbols-outlined">{t('qr_code_scanner')}</span>
                            </div>
                            <h3>{t('QR Join, Trips & Wallet Sync')}</h3>
                            <p>{t('Join rooms via QR code or invite link, manage shared Trip Wallets with 30-day media folders, and auto-sync your Personal Wallet.')}</p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    )
}

export default FeaturesPage
