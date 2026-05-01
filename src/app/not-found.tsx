import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="font-display text-7xl font-semibold text-accent">404</p>
        <p className="mt-3 text-mute">No hemos encontrado lo que buscas.</p>
        <Link href="/" className="btn-primary mt-6 inline-flex">Volver al inicio</Link>
      </div>
    </main>
  );
}
