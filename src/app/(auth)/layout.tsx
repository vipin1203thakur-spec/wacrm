import type { Metadata } from "next";
import type { ReactNode } from "react";

// Shared metadata for auth pages (login / signup / forgot-password).
// None of these should be indexed — they'd compete with the marketing
// landing in SERPs and offer nothing to a searcher who hasn't already
// signed up. Each page still gets its own <title> via its own
// metadata.title override below the route group layout.
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  // Each auth page fills the space above the footer (flex-1), so the
  // privacy link stays on the first screen instead of below the fold.
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {children}
      <footer className="p-4 text-center text-sm text-muted-foreground">
        {/* Plain <a>: /privacy-policy is a route handler, not a page. */}
        <a href="/privacy-policy" className="underline underline-offset-4">
          ASKB Privacy Policy
        </a>
      </footer>
    </div>
  );
}
