import { useState } from 'react'
import type { FormEvent } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <section className={styles.contact}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <div className={styles.icon} aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
              <path d="M3.5 6.5h17v11h-17z" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </div>
          <p className="eyebrow">Private client services</p>
          <h1 className="headline">Contact us</h1>
          <p className={styles.copy}>
            Whether you are searching for the perfect piece or need guidance caring
            for one you already own, our client advisors are here to help.
          </p>

          <div className={styles.details}>
            <a href="mailto:concierge@aurum.com">concierge@aurum.com</a>
            <span aria-hidden="true" />
            <a href="tel:+919876543210">+91 98765 43210</a>
          </div>

          <div className={styles.location} aria-label="Aurum studio location in India">
            <div className={styles.mapLines} />
            <div className={styles.pin}><i /></div>
            <p>Our atelier</p>
            <small>Mumbai, India</small>
          </div>
        </div>

        <div className={styles.formWrap}>
          <p className="eyebrow">Send an enquiry</p>
          <h2>How may we assist you?</h2>
          <form onSubmit={handleSubmit} className={styles.form}>
            <label>
              Full name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Subject
              <select name="subject" defaultValue="">
                <option value="" disabled>Select an enquiry</option>
                <option>Product enquiry</option>
                <option>Private appointment</option>
                <option>Jewellery care</option>
                <option>Order support</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows={4} required />
            </label>
            <button type="submit" className="btn-ghost">Send enquiry</button>
            <p className={styles.status} aria-live="polite">
              {sent ? 'Thank you. Your enquiry has been prepared for our client services team.' : ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
