"use client";

import Image from "next/image";
import Link from "next/link";

type LanyardProps = {
  name: string;
  title: string;
  avatar: string;
  tags?: string[];
  linkHref?: string;
  linkLabel?: string;
  className?: string;
};

export default function RBLanyard({
  name,
  title,
  avatar,
  tags = [],
  linkHref = "/resume",
  linkLabel = "Read Resume",
  className = "",
}: LanyardProps) {
  return (
    <div className={`relative mx-auto w-full flex justify-center ${className}`}>
      {/* Strap (rope) */}
      <div className="pointer-events-none absolute -top-28 h-24 w-1 rounded-full bg-black shadow-md" />

      {/* Ring/Clip */}
      <div className="pointer-events-none absolute -top-6 h-8 w-8 rounded-full border-2 border-neutral-300 bg-neutral-100 shadow" />

      {/* Badge/Card */}
      <div className="relative w-[320px] rounded-2xl border border-neutral-200 bg-white p-5 shadow-lg ring-1 ring-black/5">
        {/* Card slot */}
        <div className="pointer-events-none absolute -top-3 left-1/2 h-6 w-14 -translate-x-1/2 rounded-md bg-neutral-800 shadow" />

        {/* Content */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4 h-24 w-24 overflow-hidden rounded-xl ring-2 ring-white shadow">
            <Image
              src={avatar}
              alt={`${name} headshot`}
              fill
              className="object-cover"
              sizes="96px"
              priority
            />
          </div>

          <h3 className="text-lg font-bold text-neutral-900">{name}</h3>
          <p className="text-sm text-neutral-600">{title}</p>

          {tags.length > 0 && (
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-700"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {linkHref && (
            <div className="mt-4">
              <Link
                href={linkHref}
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-white hover:shadow-sm"
                target={linkHref.startsWith("http") ? "_blank" : undefined}
                rel={linkHref.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {linkLabel} <span aria-hidden>↗</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
