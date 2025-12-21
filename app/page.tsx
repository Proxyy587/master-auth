import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-stretch justify-between bg-zinc-50 font-sans dark:bg-black">
     
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center space-y-10 py-32 px-16 bg-white dark:bg-black sm:items-start lg:w-[700px]">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            master-auth
          </h1>
          <p className="max-w-md text-zinc-600 dark:text-zinc-400">
            Login or create an account to get started. Please give a star on GitHub if you like it.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="/auth/login"
            >
            Login
          </Link>
          <Link
            href="/auth/login"
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
          >
            Create account
          </Link>
        </div>
      </main>
      <div className="hidden lg:block relative flex-1 min-h-screen">
        <Image
          src="/bg.jpeg"
          alt="Background"
          fill
          priority
          className="object-cover w-full h-full"
        />
      </div>
    </div>
  );
}
