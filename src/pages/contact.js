import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Contact Us</h1>
      {submitted ? (
        <p>Thank you! We will get back to you shortly.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>Name: <input type="text" required /></label><br /><br />
          <label>Email: <input type="email" required /></label><br /><br />
          <label>Message: <textarea required /></label><br /><br />
          <button type="submit">Send</button>
        </form>
      )}
      <p style={{ marginTop: '2rem' }}>
        📍 Mbarara, Uganda | ☎ +256-700-000-000
      </p>
    </main>
  )
}
