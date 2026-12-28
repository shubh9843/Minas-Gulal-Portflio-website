import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { heap, productBySlug } from '../data/catalogue.js'
import { company, emailjs } from '../data/company.js'
import { splash } from '../lib/gulal.js'
import Email from '../components/Email.jsx'
import Flood from '../components/Flood.jsx'
import PageGate from '../components/PageGate.jsx'
import { ContactSkeleton } from '../components/Skeletons.jsx'
import SplatText from '../components/SplatText.jsx'

async function send(values) {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: emailjs.serviceId,
      template_id: emailjs.templateId,
      user_id: emailjs.publicKey,
      template_params: values,
    }),
  })
  if (!res.ok) throw new Error(await res.text())
}

function ContactForm() {
  const [params] = useSearchParams()
  const product = productBySlug(params.get('product'))
  const [state, setState] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setState('sending')
    try {
      await send(Object.fromEntries(new FormData(form)))
      setState('sent')
      splash(window.innerWidth / 2, window.innerHeight / 2, 'pink', true)
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div className="form form-sent" role="status">
        <img src={heap('pink')} alt="" />
        <h2 className="display">Message sent</h2>
        <p>We have your details and will get back to you by phone or email.</p>
        <button className="button" type="button" onClick={() => setState('idle')}>
          Write another message
        </button>
      </div>
    )
  }

  // Field names match the template on the existing EmailJS account.
  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Phone
        <input name="Phone" type="tel" autoComplete="tel" required />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows="5"
          required
          defaultValue={product ? `I would like to know more about ${product.name} (${product.size}).\n` : ''}
          placeholder="Tell us which packs you need and how many"
        />
      </label>
      {state === 'failed' && (
        <p className="form-error" role="alert">
          The message did not go through. Try again, or call {company.phones[0].label}.
        </p>
      )}
      <button className="button" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending message' : 'Send message'}
      </button>
    </form>
  )
}

export default function Contact() {
  return (
    <PageGate
      id="contact"
      title="Contact"
      description="Contact Minas Gulal (National Dyestuff and Chemical) in Delhi for bulk orders, pouches, herbal gift packs, and wholesale enquiries."
      images={[heap('pink')]}
      skeleton={<ContactSkeleton />}
    >
      <Flood shade="blue" className="contact">
        <div className="wrap page-top contact-grid">
          <div>
            <SplatText as="h1" className="display display-xl" text="Order colour, or just ask" />
            <dl className="contact-list">
              <div>
                <dt>Call</dt>
                {company.phones.map((p) => (
                  <dd key={p.href}>
                    <a href={p.href}>{p.label}</a>
                  </dd>
                ))}
              </div>
              <div>
                <dt>Ask for</dt>
                {company.people.map((p) => (
                  <dd key={p}>{p}</dd>
                ))}
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <Email />
                </dd>
              </div>
              <div>
                <dt>Office</dt>
                {company.address.map((a) => (
                  <dd key={a}>{a}</dd>
                ))}
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </Flood>
    </PageGate>
  )
}
