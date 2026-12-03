export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[var(--copilot-gradient)] min-h-screen antialiased">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">{children}</main>
    </div>
  );
}
