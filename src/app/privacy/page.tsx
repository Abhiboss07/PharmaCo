import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Privacy Notice (Demo) | PharmaCo Public Demo",
  description:
    "Frontend-only privacy notice explaining how PharmaCo Public Demo handles data.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-ivory py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="pb-6 border-b border-hairline">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Demo Privacy Notice
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-charcoal">
                Privacy &amp; frontend-only behaviour
              </h1>
            </div>

            <section className="space-y-3 text-sm sm:text-base text-charcoal/90 leading-relaxed">
              <h2 className="text-lg font-semibold text-charcoal">
                1. No server transmission or health-data storage
              </h2>
              <p>
                PharmaCo V1.2 is a static/frontend demonstration storefront. Any
                prescription file selected on the Upload Prescription page is
                validated locally inside your browser using JavaScript/Zod and
                is never uploaded, transmitted, or stored on a server.
              </p>
            </section>

            <section className="space-y-3 text-sm sm:text-base text-charcoal/90 leading-relaxed">
              <h2 className="text-lg font-semibold text-charcoal">
                2. Demo Inquiry List (Session Storage)
              </h2>
              <p>
                Items added to your Demo Inquiry List are stored only in your
                browser&apos;s temporary <code>sessionStorage</code> so the list
                persists while you navigate between demo pages. Closing your
                browser tab clears it automatically.
              </p>
            </section>

            <section className="space-y-3 text-sm sm:text-base text-charcoal/90 leading-relaxed">
              <h2 className="text-lg font-semibold text-charcoal">
                3. Client deployments
              </h2>
              <p>
                When this template is customized and deployed for an independent
                pharmacy, that pharmacy owner is responsible for publishing
                their own privacy policy and applicable regulatory notices.
              </p>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-hairline bg-stone">
              <Image
                src="/images/editorial-wellness.jpg"
                alt="Calm morning tabletop with wellness bottle and notebook"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-xl border border-hairline bg-white p-5 space-y-2">
              <h2 className="text-sm font-semibold text-charcoal">
                Related demo pages
              </h2>
              <p className="text-xs text-muted leading-relaxed">
                Review our illustrative{" "}
                <Link href={routes.terms} className="text-forest font-medium hover:underline">
                  Terms of Demo Use
                </Link>{" "}
                or test local-only file checks on{" "}
                <Link href={routes.uploadPrescription} className="text-forest font-medium hover:underline">
                  Upload Prescription
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
