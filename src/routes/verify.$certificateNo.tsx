import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Hash,
  Mail,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { ReactNode } from "react";
import { CONTACT, LOGO_SRC } from "@/lib/site-data";

const CERTIFICATES: Record<
  string,
  {
    certificateNo: string;
    recipient: string;
    programme: string;
    completionDate: string;
    issuer: string;
  }
> = {
  "SYL-2026-0203": {
    certificateNo: "SYL/2026/0203",
    recipient: "Asim Usman Dubala",
    programme: "Robotics Engineering",
    completionDate: "31 December 2026",
    issuer: "SYLUTION LTD",
  },
};

export const Route = createFileRoute("/verify/$certificateNo")({
  head: () => ({
    meta: [
      { title: "Certificate Verification | SYLUTION" },
      {
        name: "description",
        content: "Verify a SYLUTION Academy certificate using its unique certificate number.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: CertificateVerificationPage,
});

function CertificateVerificationPage() {
  const { certificateNo } = Route.useParams();
  const certificate = CERTIFICATES[certificateNo.toUpperCase()];

  return (
    <section className="container-x section-y">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <img src={LOGO_SRC} alt="SYLUTION" className="h-16 w-auto max-w-[220px] object-contain" />
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Official certificate register
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Certificate verification
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
            Check the certificate details recorded by SYLUTION LTD using the unique certificate number.
          </p>
        </div>

        {certificate ? (
          <div className="overflow-hidden rounded-3xl border border-emerald-200 bg-background shadow-xl shadow-black/5">
            <div className="flex flex-col items-center bg-emerald-50 px-6 py-8 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                <ShieldCheck className="h-9 w-9" />
              </span>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-extrabold tracking-wide text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                VERIFIED IN SYLUTION RECORDS
              </div>
              <p className="mt-3 max-w-lg text-sm leading-6 text-emerald-900/80">
                This certificate number matches a certificate entry in the SYLUTION verification register.
              </p>
            </div>

            <div className="p-6 sm:p-9">
              <div className="grid gap-5 sm:grid-cols-2">
                <Detail
                  icon={<GraduationCap className="h-5 w-5" />}
                  label="Certificate holder"
                  value={certificate.recipient}
                />
                <Detail
                  icon={<Hash className="h-5 w-5" />}
                  label="Certificate number"
                  value={certificate.certificateNo}
                />
                <Detail
                  icon={<BadgeCheck className="h-5 w-5" />}
                  label="Programme completed"
                  value={certificate.programme}
                />
                <Detail
                  icon={<CalendarDays className="h-5 w-5" />}
                  label="Completion date"
                  value={certificate.completionDate}
                />
              </div>
              <div className="mt-7 border-t border-border pt-6 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Issued by
                </p>
                <p className="mt-2 font-display text-lg font-extrabold">{certificate.issuer}</p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <Mail className="h-4 w-4" /> {CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-red-200 bg-background p-8 text-center shadow-xl shadow-black/5 sm:p-10">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-red-50 text-red-600">
              <XCircle className="h-9 w-9" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-extrabold">Certificate not found</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
              We could not find this certificate number in the SYLUTION verification register. Check the number and try again, or contact SYLUTION using the official email below.
            </p>
            <p className="mt-5 font-semibold">{certificateNo}</p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              <Mail className="h-4 w-4" /> {CONTACT.email}
            </a>
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-muted-foreground">
            Verification confirms whether the details match the current SYLUTION register. For questions, contact the issuer directly.
          </p>
          <Link to="/" className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline">
            Return to SYLUTION website
          </Link>
        </div>
      </div>
    </section>
  );
}

function Detail({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-center gap-2 text-primary">
        {icon}
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
      </div>
      <p className="mt-3 break-words font-semibold">{value}</p>
    </div>
  );
}
