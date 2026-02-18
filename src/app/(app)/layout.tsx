import { Navbar } from "@/components/layout/navbar";
import { AuthHydrator } from "@/components/providers/auth-hydrator";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <AuthHydrator />
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
