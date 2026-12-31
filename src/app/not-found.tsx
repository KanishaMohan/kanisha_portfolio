import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center py-20 text-center">
      <div className="max-w-md space-y-5 rounded-3xl border border-[#383D3D] bg-[#131718] p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF4E26]/35 bg-[#FF4E26]/12 text-[#FF4E26]">
          <Compass className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-[#FF4E26]">
            404 · Page Not Found
          </p>
          <h1 className="text-2xl font-bold text-[#F2EFE8]">
            Looks like you wandered off the grid
          </h1>
          <p className="text-sm text-[#F2EFE8]/60">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF4E26] px-4 py-2.5 text-xs font-bold text-[#080A0A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#383D3D] bg-[#1C2223] px-4 py-2.5 text-xs font-medium text-[#F2EFE8] hover:border-[#FF4E26]"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
