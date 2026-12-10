import React from "react";
import LegalLine from "@/components/site/LegalLine";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-28 sm:px-8 lg:px-10">
        <h1 className="text-3xl font-semibold tracking-tight">
          Page not found
        </h1>
        <p className="mt-5">
          <a href="/" className="text-primary hover:underline">
            Go to the Halimede home page
          </a>
        </p>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 lg:px-10">
          <LegalLine />
        </div>
      </footer>
    </div>
  );
}
