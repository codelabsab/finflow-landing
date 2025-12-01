"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

const GlobalError = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div>
      <h2>Oj, något gick fel!</h2>
      <button onClick={() => reset()}>Försök igen</button>
    </div>
  );
};

export default GlobalError;
