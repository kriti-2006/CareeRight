import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-6 text-center">
      <div>
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest text-cloud">
          <Compass className="h-7 w-7" />
        </span>
        <h1 className="display mt-8 text-[clamp(3rem,10vw,6rem)] text-ink">404</h1>
        <p className="mt-2 text-lg text-stone">
          This path doesn&apos;t lead anywhere — but yours can.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="pill h-12 gap-2 bg-forest px-6 text-[15px] font-medium text-cloud shadow-soft transition-colors hover:bg-forest-deep"
          >
            Back home
          </Link>
          <Link
            href="/quiz"
            className="pill h-12 gap-2 bg-cloud px-6 text-[15px] font-medium text-ink shadow-soft ring-1 ring-black/5 transition-colors hover:shadow-lift"
          >
            Take the quiz
          </Link>
        </div>
      </div>
    </main>
  );
}
