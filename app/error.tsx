"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="shell py-32">
      <h1 className="text-4xl font-semibold tracking-tight">This page could not load.</h1>
      <p className="mt-4 text-muted">Try again, or refresh the page.</p>
      <button type="button" onClick={reset} className="btn btn-dark mt-8">
        Try again
      </button>
    </div>
  );
}