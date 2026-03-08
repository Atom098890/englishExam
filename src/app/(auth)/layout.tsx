import { LogoMark } from "@/components/ui/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center gap-3">
          <LogoMark size={52} />
          <div className="text-center">
            <h1 className="text-xl font-semibold tracking-tight">
              IELTS<span className="text-muted-foreground font-normal"> Trainer</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              AI-powered writing practice
            </p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
