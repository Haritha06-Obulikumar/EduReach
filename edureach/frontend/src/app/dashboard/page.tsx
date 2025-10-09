'use client';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url, {
  headers: { Authorization: `Bearer ${typeof window !== 'undefined' ? localStorage.getItem('token') || '' : ''}` }
}).then(r => r.json());

export default function DashboardPage() {
  const { data: courses } = useSWR(`${process.env.NEXT_PUBLIC_API_URL}/courses`, fetcher);
  const { data: recs } = useSWR(`${process.env.NEXT_PUBLIC_ML_URL}/recommendations`, (url) => fetch(url).then(r => r.json()));

  return (
    <main>
      <h1>Dashboard</h1>
      <section>
        <h2>Your Courses</h2>
        <ul>
          {(courses?.items || []).map((c: any) => (
            <li key={c.id}>{c.title}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Recommended for You</h2>
        <ul>
          {(recs?.items || []).map((r: any) => (
            <li key={r.id}>{r.title}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}