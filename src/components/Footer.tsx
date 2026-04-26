import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-gray-100/90 bg-canvas/90">
      <div className="section-inner flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
        <p className="text-sm leading-relaxed text-fg-subtle">
          © {new Date().getFullYear()} {site.personName}. All rights reserved.
        </p>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-fg-subtle">
          <Link
            href="/contact"
            className="font-medium text-fg/90 transition duration-200 hover:text-brand-600"
          >
            Contact
          </Link>
          <a
            href={`mailto:${site.contactEmail}`}
            className="transition duration-200 hover:text-fg"
          >
            {site.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
