export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-xl font-bold text-gold-dark">
            W
          </div>
          <h1 className="text-xl font-bold">IELTS Trainer</h1>
        </div>
        {children}
      </div>
    </div>
  );
}
