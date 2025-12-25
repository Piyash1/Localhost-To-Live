import {
  CompassIcon,
  HomeIcon,
  Loader,
  SparkleIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/button";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
import { Suspense } from "react";
import CustomUserButton from "./custom-user-button";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center group shrink-0">
      <Image
        src="/logo.png"
        alt="LocalhostToLive Logo"
        width={48}
        height={48}
        className="w-10 h-10 sm:w-12 sm:h-12 transition-transform group-hover:scale-110"
      />
      <span className="font-bold text-lg sm:text-xl tracking-tight hidden sm:inline-block">
        Localhost <span className="text-primary">ToLive</span>
      </span>
      <span className="font-bold text-lg sm:text-xl tracking-tight sm:hidden">
        <span className="text-primary">L2L</span>
      </span>
    </Link>
  );
};

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="wrapper px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo />
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hover:bg-muted/50 rounded-md"
            >
              <HomeIcon className="size-4" />
              <span>Home</span>
            </Link>
            <Link
              href="/explore"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hover:bg-muted/50 rounded-md"
            >
              <CompassIcon className="size-4" />
              <span>Explore</span>
            </Link>
          </nav>

          {/* Mobile Navigation - Icon Only */}
          <nav className="flex md:hidden items-center gap-1">
            <Link
              href="/"
              className="flex items-center justify-center p-2 text-muted-foreground hover:text-foreground transition-colors hover:bg-muted/50 rounded-md"
              aria-label="Home"
            >
              <HomeIcon className="size-5" />
            </Link>
            <Link
              href="/explore"
              className="flex items-center justify-center p-2 text-muted-foreground hover:text-foreground transition-colors hover:bg-muted/50 rounded-md"
              aria-label="Explore"
            >
              <CompassIcon className="size-5" />
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
            <Suspense
              fallback={
                <div className="flex items-center justify-center w-8 h-8">
                  <Loader className="size-4 animate-spin" />
                </div>
              }
            >
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant="ghost" size="sm" className="hidden lg:flex">
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button size="sm">Sign Up</Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Button asChild size="sm" className="hidden lg:flex">
                  <Link href="/submit">
                    <SparkleIcon className="size-4" />
                    Submit Project
                  </Link>
                </Button>
                <Button asChild size="sm" variant="ghost" className="lg:hidden">
                  <Link href="/submit" aria-label="Submit Project">
                    <SparkleIcon className="size-4" />
                  </Link>
                </Button>
                <CustomUserButton />
              </SignedIn>
            </Suspense>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <Suspense
              fallback={
                <div className="flex items-center justify-center w-8 h-8">
                  <Loader className="size-4 animate-spin" />
                </div>
              }
            >
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant="ghost" size="sm" className="px-2">
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button size="sm" className="px-3 text-xs sm:text-sm">
                    Sign Up
                  </Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Button asChild size="sm" variant="ghost" className="px-2">
                  <Link href="/submit" aria-label="Submit Project">
                    <SparkleIcon className="size-4" />
                  </Link>
                </Button>
                <CustomUserButton />
              </SignedIn>
            </Suspense>
          </div>
        </div>
      </div>
    </header>
  );
}
