import { Link } from "react-router";
import { buttonStyles } from "@/components/ui/button";

export function NotFound() {
  return (
    <section className="tone tone-workflow">
      <div className="page flex min-h-[75vh] flex-col items-start justify-center py-20">
        <h1 className="max-w-4xl text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          This page doesn't exist
        </h1>
        <p className="mt-6 max-w-md text-xl leading-relaxed text-muted">
          It may have moved, or the address may be wrong.
        </p>
        <Link to="/work" className={`${buttonStyles("solid")} mt-8`}>
          See my work
        </Link>
      </div>
    </section>
  );
}
