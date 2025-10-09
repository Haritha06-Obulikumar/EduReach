import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <h1>EduReach</h1>
      <p>Affordable online learning for rural students.</p>
      <nav>
        <Link href="/auth/login">Login</Link> |{' '}
        <Link href="/auth/register">Register</Link> |{' '}
        <Link href="/dashboard">Dashboard</Link>
      </nav>
    </main>
  );
}