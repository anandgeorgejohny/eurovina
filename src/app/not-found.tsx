import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center bg-white pt-28 pb-20">
      <div className="ev-container text-center">
        <p className="font-serif text-xl font-medium italic text-[#7A5B20]">404</p>
        <h1 className="mt-3 font-sans text-3xl font-bold text-royal-navy sm:text-5xl">
          Page not found.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] text-slate-grey">
          The page you are looking for may have moved or no longer exists.
        </p>
        <div className="mt-8">
          <Link href="/" className="ev-btn-primary">
            <ArrowLeft className="h-4 w-4" />
            <span>Return home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
