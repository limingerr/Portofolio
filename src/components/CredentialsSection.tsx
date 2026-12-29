"use client";

import { useEffect, useState } from "react";
import { CREDENTIALS, type CredentialItem } from "@/data/portfolio";
import { TiltFrame } from "./TiltFrame";

type CertFilter = "all" | CredentialItem["category"];

const FILTERS: { id: CertFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "competition", label: "Lomba Nasional" },
  { id: "experience", label: "Studi Independen" },
  { id: "bootcamp", label: "Bootcamp" },
  { id: "ai-lab", label: "AI & Lab" },
];

export function CredentialsSection() {
  const [filter, setFilter] = useState<CertFilter>("all");
  const [selectedCert, setSelectedCert] = useState<CredentialItem | null>(null);

  const featuredAwards = CREDENTIALS.filter((item) => item.featured);
  const archiveItems = CREDENTIALS.filter(
    (item) => !item.featured && (filter === "all" || item.category === filter)
  );
  const showFeatured = filter === "all" || filter === "competition";

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="prestasi"
      className="border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
              Prestasi & Sertifikasi
            </h2>
            <p className="mt-3 max-w-xl text-base text-ink-secondary">
              Dua gelar juara tingkat nasional, Studi Independen Mandiri VINIX7
              (4 bulan), serta rekam jejak bootcamp dan lab teknis. Klik item
              mana pun untuk melihat detail atau dokumen aslinya.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter prestasi dan sertifikat"
            className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex min-h-[44px] items-center rounded-[7px] border px-4 text-sm font-medium transition-colors ${
                    active
                      ? "border-accent-text bg-accent-soft text-accent-text"
                      : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {showFeatured && (
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {featuredAwards.map((award, idx) => (
              <div
                key={award.id}
                className={
                  idx === 0 ? "min-w-0 lg:col-span-7" : "min-w-0 lg:col-span-5"
                }
              >
                <TiltFrame maxTilt={5} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(award)}
                    className="group flex h-full w-full flex-col overflow-hidden rounded-[14px] border border-line-strong bg-surface p-5 text-left transition-colors hover:border-accent-text"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-accent-text">
                        {award.rankLabel} · Nasional
                      </span>
                      <span className="font-mono text-xs text-ink-muted">
                        {award.date}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-ink sm:text-2xl">
                      {award.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {award.issuer}
                    </p>

                    <div className="mt-5 overflow-hidden rounded-[9px] border border-line bg-canvas">
                      <img
                        src={award.fileSrc}
                        alt={`Sertifikat ${award.title} dari ${award.issuer}`}
                        width={award.width}
                        height={award.height}
                        loading="lazy"
                        className="block h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>

                    <p className="mt-auto break-all pt-4 font-mono text-[11px] text-ink-muted">
                      No. {award.serial}
                    </p>
                  </button>
                </TiltFrame>
              </div>
            ))}
          </div>
        )}

        <div className="mt-14">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <h3 className="font-display text-lg font-semibold text-ink">
              Pengalaman, Bootcamp, Webinar & Lab
            </h3>
            <span className="font-mono text-xs text-ink-muted">
              {archiveItems.length} Dokumen
            </span>
          </div>

          {archiveItems.length === 0 ? (
            <div className="border-b border-line py-10 text-center">
              <p className="text-sm text-ink-secondary">
                Tidak ada dokumen tambahan di kategori ini.
              </p>
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-[7px] border border-line-strong bg-surface px-4 text-sm font-medium text-ink hover:border-accent-text"
              >
                Tampilkan Semua Sertifikat
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-line border-b border-line">
              {archiveItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(item)}
                    className="grid w-full gap-2 py-5 text-left transition-colors hover:bg-surface/65 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-3"
                  >
                    <div className="sm:col-span-5">
                      <p className="font-display text-base font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm text-ink-secondary">
                        {item.issuer}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:col-span-4 sm:flex-col sm:items-start">
                      <span className="font-mono text-accent-text">
                        {item.durationOrRank}
                      </span>
                      <span className="text-ink-muted">{item.date}</span>
                    </div>
                    <div className="sm:col-span-3 sm:text-right">
                      <span className="inline-flex items-center font-mono text-xs font-medium text-ink-secondary">
                        {item.fileType === "pdf"
                          ? "Tinjau PDF"
                          : item.fileType === "image"
                            ? "Tinjau Gambar"
                            : "Lihat Ringkasan"}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau sertifikat ${selectedCert.title}`}
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-[14px] border border-line-strong bg-surface p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="font-mono text-xs text-accent-text">
                  {selectedCert.categoryLabel} · {selectedCert.date}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-ink">
                  {selectedCert.title}
                </h3>
                <p className="mt-0.5 text-sm text-ink-secondary">
                  {selectedCert.issuer}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {selectedCert.fileSrc && (
                  <a
                    href={selectedCert.fileSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-[6px] bg-accent-solid px-4 text-sm font-semibold text-white hover:bg-accent-solid-hover"
                  >
                    Buka File Asli
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="inline-flex min-h-[44px] items-center rounded-[6px] border border-line-strong bg-surface-2 px-4 text-sm font-medium text-ink hover:border-accent-text"
                >
                  Tutup
                </button>
              </div>
            </div>

            {selectedCert.fileType !== "none" && selectedCert.fileSrc && (
              <div className="mt-5">
                {selectedCert.fileType === "image" ? (
                  <img
                    src={selectedCert.fileSrc}
                    alt={`Sertifikat ${selectedCert.title}`}
                    width={selectedCert.width}
                    height={selectedCert.height}
                    className="block h-auto w-full rounded-[8px] border border-line"
                  />
                ) : (
                  <div className="space-y-4">
                    <iframe
                      src={selectedCert.fileSrc}
                      title={`Pratinjau PDF ${selectedCert.title}`}
                      width={960}
                      height={560}
                      className="h-[58vh] w-full rounded-[8px] border border-line bg-canvas"
                    />
                    <p className="text-xs text-ink-muted">
                      Jika pratinjau PDF tidak tampil di browser seluler, tekan
                      tombol Buka File Asli di atas untuk mengunduh atau melihat
                      dokumen penuh.
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 space-y-1 text-sm text-ink-secondary">
              <p>{selectedCert.description}</p>
              {selectedCert.team && (
                <p className="text-xs text-ink-muted">
                  Tim: {selectedCert.team}
                </p>
              )}
              {selectedCert.serial && (
                <p className="font-mono text-xs text-ink-muted">
                  Nomor Sertifikat: {selectedCert.serial}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
