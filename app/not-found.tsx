import React from "react";
import SiteFooter from "@/components/site/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-28 sm:px-8 lg:px-10">
        <h1 className="font-display text-5xl">
          Page not found
        </h1>
        <p className="mt-5">
          <a href="/" className="text-primary hover:underline">
            Go to the Halimede home page
          </a>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
