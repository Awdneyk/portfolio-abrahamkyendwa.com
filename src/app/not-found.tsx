import Link from "next/link";
import { SlimFooter } from "@/components/Footer";

export const metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <>
      <main className="mx-auto max-w-[1100px] px-5 pt-[18vh] pb-[14vh] md:px-10">
        <p className="label text-[13px] text-accent">404</p>
        <h1 className="mt-7 text-[clamp(40px,6vw,80px)] leading-none font-semibold tracking-[-0.03em]">
          Nothing here.
        </h1>
        <Link href="/" className="label link tap mt-10 inline-block text-[13px] text-muted">
          <span className="arrow arrow-prev" aria-hidden="true">←</span> Back home
        </Link>
      </main>
      <SlimFooter variant="info" />
    </>
  );
}
