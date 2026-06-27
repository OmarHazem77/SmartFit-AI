"use client";

import {
  useUser,
  SignOutButton,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { DumbbellIcon, HomeIcon, UserIcon, ZapIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function Navbar() {
  const { isSignedIn } = useUser();

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-background/60 backdrop-blur-md border-b border-border py-3">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <div className="p-1 bg-primary/10 rounded">
            <ZapIcon className="w-4 h-4 text-primary" />
          </div>
          <span className="text-xl font-bold font-mono">
            Smart<span className="text-primary">Fit</span>
          </span>
          
        </Link>

        {/* NAVIGATION */}
        <nav className="flex items-center gap-5">
          {isSignedIn ? (
            <>
              <Link
                href="/"
                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
              >
                <HomeIcon size={16} />
                <span>Home</span>
              </Link>

              <Link
                href="/generate-program"
                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
              >
                <DumbbellIcon size={16} />
                <span>Generate</span>
              </Link>

              <Link
                href="/profile"
                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
              >
                <UserIcon size={16} />
                <span>Profile</span>
              </Link>

              <Button
                asChild
                variant="outline"
                className="ml-2 border-primary/50 text-primary hover:text-white hover:bg-primary/10"
              >
                <Link href="/generate-program">Get Started</Link>
              </Button>

              <UserButton />

              <SignOutButton>
                <Button
                  variant="outline"
                  className="text-destructive hover:bg-red-600 hover:text-white ml-2"
                >
                  Sign out
                </Button>
              </SignOutButton>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <SignInButton>
                <Button
                  variant="outline"
                  className="border-primary/50 text-primary hover:text-white hover:bg-primary/10"
                >
                  Sign in
                </Button>
              </SignInButton>

              <SignUpButton>
                <Button
                  variant="default"
                  className="bg-primary text-white hover:bg-primary/80"
                >
                  Sign up
                </Button>
              </SignUpButton>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
