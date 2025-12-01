// BlogLayout wraps all blog pages and posts. Add styling or navigation here if needed.
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="mt-20 px-3">
      {children}
    </section>
  );
}
