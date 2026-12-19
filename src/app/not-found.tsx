import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <section className="hero">
        <h1>This page doesn’t exist.</h1>
        <p className="lead">The link may be old, or the address has a typo.</p>
        <p className="actions"><Link className="button" href="/">Go to the home page</Link></p>
      </section>
    </main>
  );
}
