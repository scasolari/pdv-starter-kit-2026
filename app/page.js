import { Suspense } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { getSession } from "../auth.js";
import { signInWithGitHub, signOutUser } from "./actions/auth.js";
import { Button } from "../components/ui/button.jsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu.jsx";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-1 flex-col items-end justify-between bg-white px-8 py-24 dark:bg-black sm:items-start sm:px-16 sm:py-32">
        <Suspense fallback={<LoginButtonFallback />}>
          <LoginButton />
        </Suspense>
      </main>
    </div>
  );
}

async function LoginButton() {
  const session = await getSession();

  if (session?.user) {
    return (
      <>
        <div className="flex w-full justify-center sm:justify-start">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button type="button" size="sm" variant="outline" className="w-full sm:w-auto !font-semibold !text-xs" />}
            >
              {session.user.email || "Email unavailable"}
              <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-fit">
              <DropdownMenuItem className="font-semibold text-xs" render={<Link href="/app/dashboard" />}>
                Dashboard
              </DropdownMenuItem>
              <DropdownMenuItem
                className="font-semibold text-xs"
                onClick={signOutUser}
              >
              Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </>
    );
  }

  return (
    <>
      <form action={signInWithGitHub} className="flex w-full justify-center sm:justify-start">
        <Button type="submit" className="w-full sm:w-auto">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
          </svg>
          Sign in with GitHub
        </Button>
      </form>
    </>
  );
}

function LoginButtonFallback() {
  return (
    <div className="flex w-full justify-center sm:justify-start">
      <Button type="button" disabled className="w-full sm:w-auto disabled:opacity-100">
        Loading...
      </Button>
    </div>
  );
}
