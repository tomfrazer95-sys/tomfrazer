import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { brand } from "@/lib/images";

export function Footer() {
  return (
    <footer className="border-t border-gray-100/90 bg-canvas/90">
      <div className="section-inner flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label={`${site.personName} — Home`}
            className="shrink-0 transition-opacity hover:opacity-80"
          >
            <Image
              src={brand.logo}
              alt=""
              width={56}
              height={56}
              className="h-7 w-7 rounded-md ring-1 ring-gray-200/70"
            />
          </Link>
          <p className="text-sm leading-relaxed text-fg-subtle">
            © {new Date().getFullYear()} {site.personName}. All rights reserved.
          </p>
        </div>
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
