"use client";

import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";

export function WaitlistForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        console.error("Failed to submit waitlist form");
        // Optionally handle error state here
      }
    } catch (error) {
      console.error("Error submitting waitlist form:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex h-12 w-full max-w-md items-center justify-center rounded-md bg-green-50 px-6 text-green-700 dark:bg-green-900/20 dark:text-green-300">
        <p className="font-medium">Tack! Du är nu uppskriven på väntelistan.</p>
      </div>
    );
  }

  return (
    <form
      className="flex w-full max-w-md items-center gap-2"
      onSubmit={handleSubmit}
    >
      <Input
        type="email"
        placeholder="Din e-postadress"
        required
        className="h-12 bg-white dark:bg-gray-950"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isLoading}
      />
      <Button
        type="submit"
        className="h-12 whitespace-nowrap bg-brand-primary px-6 text-base font-semibold text-white hover:bg-brand-dark"
        disabled={isLoading}
      >
        {isLoading ? "Skickar..." : "Gå med i väntelistan"}
      </Button>
    </form>
  );
}
