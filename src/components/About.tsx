"use client";

import { TinaField } from "./TinaField";
import { Reveal } from "./Reveal";
import { sanitizeImageSrc } from "@/lib/security";
import type { AboutQuery } from "@/tina/__generated__/types";

export function AboutSection({ about }: { about: AboutQuery["about"] }) {
  const aboutImage = sanitizeImageSrc(about.image);

  return (
    <section
      id="sobre-nosotros"
      className="border-y border-emerald-950/8 bg-[#f6faf8] py-20 sm:py-28"
    >
      <div className="relative z-20 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 shadow-2xs">
                Quiénes somos
              </span>
              <TinaField data={about} field="heading" className="mt-4">
                <h2 className="text-3xl font-bold tracking-[-0.025em] text-slate-950 sm:text-4xl">
                  {about.heading}
                </h2>
              </TinaField>
              {about.intro ? (
                <TinaField data={about} field="intro" className="mt-5">
                  <p className="text-lg leading-relaxed text-slate-600">
                    {about.intro}
                  </p>
                </TinaField>
              ) : null}
            </Reveal>

            <div className="mt-10 space-y-5">
              {about.mission ? (
                <Reveal delay={80}>
                  <TinaField data={about} field="mission">
                    <div className="rounded-2xl border border-emerald-950/10 border-l-4 border-l-emerald-600 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-950/[0.06]">
                    <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#04231c] text-emerald-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.6}
                          stroke="currentColor"
                          className="h-4.5 w-4.5"
                          aria-hidden
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.63 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
                          />
                        </svg>
                      </span>
                      {about.mission.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {about.mission.text}
                    </p>
                    </div>
                  </TinaField>
                </Reveal>
              ) : null}

              {about.vision ? (
                <Reveal delay={160}>
                  <TinaField data={about} field="vision">
                    <div className="rounded-2xl border border-emerald-950/10 border-l-4 border-l-teal-600 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-950/[0.06]">
                    <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#04231c] text-teal-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.6}
                          stroke="currentColor"
                          className="h-4.5 w-4.5"
                          aria-hidden
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                          />
                        </svg>
                      </span>
                      {about.vision.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {about.vision.text}
                    </p>
                    </div>
                  </TinaField>
                </Reveal>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-2">
            {aboutImage ? (
              <Reveal>
                <TinaField data={about} field="image" className="mb-8">
                  <div className="overflow-hidden rounded-2xl border border-emerald-950/10 bg-white p-2 shadow-lg shadow-emerald-950/8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={aboutImage}
                      alt={about.heading}
                      className="h-64 w-full rounded-xl object-cover"
                    />
                  </div>
                </TinaField>
              </Reveal>
            ) : null}

            <Reveal>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold tracking-tight text-slate-900">
                  Nuestros valores
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-700">
                  Cultura CFMC
                </span>
              </div>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {about.values?.map((value, i) =>
                value ? (
                  <Reveal key={i} delay={i * 75} className="h-full">
                    <TinaField data={about} field="values" className="h-full">
                      <div className="group flex h-full flex-col rounded-2xl border border-emerald-950/10 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-950/[0.07]">
                        <span className="font-mono text-xs font-semibold text-emerald-600">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h4 className="mt-2.5 text-base font-bold text-slate-900 transition-colors group-hover:text-emerald-700">
                          {value.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {value.text}
                        </p>
                      </div>
                    </TinaField>
                  </Reveal>
                ) : null
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
