export default function Footer() {
  return (
    <footer className="border-t border-ink-line mt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-paper-dim">
        <p>
          Built by{" "}
          <span className="text-paper font-medium">Priyanshu Srivastava</span>
        </p>
        <a
          href="mailto:priyanshusrivastava318@gmail.com"
          className="font-mono text-sky hover:text-amber transition-colors duration-150"
        >
          priyanshusrivastava318@gmail.com
        </a>
      </div>
    </footer>
  );
}
