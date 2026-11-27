import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const subscribe = event => {
    event.preventDefault()
    const valid = /^\S+@\S+\.\S+$/.test(email)
    setMessage(valid ? 'You’re subscribed.' : 'Enter a valid email address.')
    if (valid) setEmail('')
  }

  return <footer className="ftr">
    <div className="wrap ftr-main">
      <div className="ftr-brand">
        <Link to="/" className="ftr-mark" aria-label="NEXORA home">
          <svg viewBox="0 0 48 42" width="34" height="30" aria-hidden="true">
            <path d="M3 3h31l11 8-15 6H15z" fill="currentColor" />
            <path d="M8 23h27l-9 15H13z" fill="currentColor" opacity=".78" />
          </svg>
        </Link>
        <div className="ftr-wordmark">NEXORA <span>GAME UNIVERSE</span></div>
        <p>A universe built for true gaming enthusiasts.</p>
        <div className="ftr-status"><i /> ALL SYSTEMS ONLINE</div>
      </div>
      <nav className="ftr-links" aria-label="Footer navigation">
        <h2>Navigate</h2>
        <Link to="/">Home</Link>
        <Link to="/games">Games</Link>
        <Link to="/categories">Categories</Link>
      </nav>
      <form className="ftr-news" onSubmit={subscribe} noValidate>
        <span className="ftr-kicker">NEXORA INTEL / 01</span>
        <h2>Stay in the game.</h2>
        <p>Get new releases and universe updates in your inbox.</p>
        <div className="ftr-field">
          <input type="email" aria-label="Email address" placeholder="you@email.com" value={email} onChange={event => setEmail(event.target.value)} />
          <button type="submit" aria-label="Subscribe to newsletter">Join <span aria-hidden="true">↗</span></button>
        </div>
        <p role="status" className="ftr-message">{message}</p>
      </form>
    </div>
    <div className="wrap ftr-bottom">
      <span>© 2026 NEXORA. ALL RIGHTS RESERVED.</span>
      <span>WEBSITE DEVELOPED BY NADIR JAMAL</span>
      <span>BUILT FOR THE NEXT LEVEL <i>◆</i></span>
    </div>
  </footer>
}

