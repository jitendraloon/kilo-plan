export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-cpki-design="workspace" data-cpki-theme="light" className="min-h-screen bg-[hsl(var(--sidebar))] text-[hsl(var(--foreground))]">
      {children}
    </div>
  );
}
