import '../styles/Legal.css'

function DeleteAccountPage() {
    return (
        <main className="page-container">
            <div className="container">
                <div className="page-header">
                    <h1>Delete Your One Room Account</h1>
                    <p className="last-updated">One Room by Urban Blend (oneroom.living)</p>
                </div>

                <div className="legal-content">
                    <section>
                        <h2>1. Delete Account Directly Inside the App</h2>
                        <p>
                            You can request deletion of your <strong>One Room</strong> account and associated personal data at any time directly from the mobile app:
                        </p>
                        <ul>
                            <li>Open the <strong>One Room</strong> app and sign in to your account.</li>
                            <li>Go to <strong>Profile</strong> (via the dashboard avatar or More menu).</li>
                            <li>Scroll to the <strong>Security</strong> section and tap <strong>Delete Account</strong>.</li>
                            <li>Enter your password (if using Email/Password login), type <strong>delete forever</strong>, check the confirmation box, and tap <strong>Delete Forever</strong>.</li>
                        </ul>
                    </section>

                    <section>
                        <h2>2. Request Deletion via Email (Without App Access)</h2>
                        <p>
                            If you have uninstalled the app or cannot sign in, email us at{' '}
                            <a href="mailto:care.oneroom@gmail.com?subject=One%20Room%20Account%20Deletion%20Request">
                                care.oneroom@gmail.com
                            </a>{' '}
                            from your registered email address with the subject{' '}
                            <strong>Account Deletion Request</strong>. We will verify your identity and process your request within 7 days.
                        </p>
                    </section>

                    <section>
                        <h2>3. Data Handling &amp; 7-Day Reactivation Window</h2>
                        <ul>
                            <li><strong>Immediate Deactivation:</strong> Your account is deactivated immediately, you are signed out, and your public community profile and Flea Market listings are hidden from other users.</li>
                            <li><strong>7-Day Recovery Period:</strong> You can reactivate your account within 7 days by signing back in with your registered credentials.</li>
                            <li><strong>After 7 Days:</strong> Your account cannot be recovered by the user; any records retained solely for legal, fraud-prevention, or shared-room ledger integrity are kept non-accessible from the app.</li>
                        </ul>
                    </section>
                </div>
            </div>
        </main>
    )
}

export default DeleteAccountPage
