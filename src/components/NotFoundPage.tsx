import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center p-8 text-center">
      <img src="/img/logo.png" alt="" className="mb-8 w-32" />
      <h1 className="mb-4 text-3xl font-extrabold">Page introuvable</h1>
      <p className="mb-8 text-ink/70">
        Cette page n’existe pas ou a été déplacée.
      </p>
      <Link to="/" className="btn-primary">
        Retour à l’accueil
      </Link>
    </main>
  )
}
