import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ fontFamily: 'Arial, sans-serif', padding: '2rem' }}>
      <h1>Veera Cleaning Services Uganda</h1>
      <p>Professional cleaning solutions in Mbarara and beyond.</p>
      <nav style={{ marginTop: '1rem' }}>
        <Link href="/about">About Us</Link> |{" "}
        <Link href="/services">Services</Link> |{" "}
        <Link href="/contact">Contact</Link>
      </nav>
    </main>
  )
}
