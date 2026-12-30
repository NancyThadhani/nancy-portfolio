import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-32">
      <h1 className="text-4xl font-semibold tracking-tight">This page does not exist.</h1>
      <p className="mt-4 text-muted">The link may be old or mistyped.</p>
      <Link href="/" className="btn btn-dark mt-8">
        Back to home
      </Link>
    </div>
  );
}