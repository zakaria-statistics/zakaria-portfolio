"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main>
      <section className="hero">
        <h1>The page didn’t load.</h1>
        <p className="lead">Reload it. If it happens again, come back in a few minutes.</p>
        <p className="actions"><button className="button" type="button" onClick={reset}>Reload the page</button></p>
      </section>
    </main>
  );
}
