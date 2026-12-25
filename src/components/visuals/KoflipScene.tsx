import { DealCard, KoflipScreen } from "./KoflipScreen";

/** Koflip's real homepage, with an illustrated property card in front. */
export function KoflipScene() {
  return (
    <div className="relative">
      <div className="md:w-[86%]">
        <KoflipScreen alt="Koflip's homepage, with buttons to submit a property or try the calculator." />
      </div>
      <div className="relative z-10 -mt-8 ml-auto w-fit md:absolute md:bottom-10 md:right-0 md:mt-0">
        <DealCard />
      </div>
    </div>
  );
}
