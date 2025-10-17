"use client";

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
}) {
  console.log(error.message);

  return (
    <div className="text-center text-lg">
      <p>An unexpected error has occurred.</p>
    </div>
  );
}
