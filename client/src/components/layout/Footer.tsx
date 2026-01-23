import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-muted py-12 border-t border-border mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <Link
            to="/"
            className="flex items-center gap-2 font-display text-xl font-bold hover:opacity-90 transition-opacity"
          >
            <img src="/logo.png" alt="Email2Verify" className="h-14 w-14" />
          </Link>
          <p className="text-sm text-muted-foreground">
            Email2Verify.com © 2013 - 2026 All rights reserved.
          </p>
        </div>
        <div className="flex gap-6">
          <Link
            href="/about"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/terms"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Terms
          </Link>
          <Link
            href="/privacy"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Privacy
          </Link>
          <Link
            href="/contact"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
