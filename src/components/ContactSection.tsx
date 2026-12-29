"use client";

import { useState, type FormEvent } from "react";
import { PROFILE } from "@/data/portfolio";
import { MagneticWrap } from "./MagneticButton";

type FormStatus = "idle" | "loading" | "success" | "error";

const FIELD_LIMITS = {
  name: 100,
  email: 254,
  comment: 2000,
} as const;

export function ContactSection() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const resetFields = () => {
    setNama("");
    setEmail("");
    setComment("");
    setWebsite("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (website.trim()) {
      setStatus("success");
      resetFields();
      return;
    }

    const trimmedName = nama.trim();
    const trimmedEmail = email.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName || !trimmedEmail || !trimmedComment) {
      setStatus("error");
      setErrorMessage("Lengkapi nama, email, dan pesan sebelum mengirim.");
      return;
    }

    if (
      trimmedName.length > FIELD_LIMITS.name ||
      trimmedEmail.length > FIELD_LIMITS.email ||
      trimmedComment.length > FIELD_LIMITS.comment
    ) {
      setStatus("error");
      setErrorMessage(
        "Nama, email, atau pesan melebihi batas panjang yang diizinkan."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setErrorMessage("Format alamat email belum valid.");
      return;
    }

    setStatus("loading");

    try {
      const payload = new FormData();
      payload.append("nama", trimmedName);
      payload.append("email", trimmedEmail);
      payload.append("comment", trimmedComment);

      await fetch(PROFILE.contactScriptUrl, {
        method: "POST",
        body: payload,
        mode: "no-cors",
      });

      setStatus("success");
      resetFields();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Pesan belum berhasil terkirim karena kendala jaringan. Silakan coba lagi atau hubungi lewat LinkedIn."
      );
    }
  };

  return (
    <section
      id="kontak"
      className="border-t border-line bg-surface/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
            Terbuka untuk kolaborasi dan proyek web.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary">
            Ingin berdiskusi soal pengembangan aplikasi fullstack, kolaborasi
            lomba, atau peluang magang? Kirim pesan melalui formulir di samping
            atau hubungi kanal di bawah ini.
          </p>

          <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
            <div className="flex items-center justify-between py-4">
              <dt className="font-mono text-xs text-ink-muted">LinkedIn</dt>
              <dd>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink transition-colors hover:text-accent-text"
                >
                  fajar-nugroho
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="font-mono text-xs text-ink-muted">GitHub</dt>
              <dd>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink transition-colors hover:text-accent-text"
                >
                  github.com/limingerr
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="font-mono text-xs text-ink-muted">Instagram</dt>
              <dd>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink transition-colors hover:text-accent-text"
                >
                  @fajr_nr4
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="font-mono text-xs text-ink-muted">Lokasi</dt>
              <dd className="text-ink-secondary">{PROFILE.location}</dd>
            </div>
          </dl>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative rounded-[16px] border border-line-strong bg-surface p-6 sm:p-8"
          >
            <div
              className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
              aria-hidden="true"
            >
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            {status === "success" && (
              <div
                role="status"
                className="mb-6 rounded-[8px] border border-accent-text/60 bg-accent-soft px-4 py-3 text-sm text-ink"
              >
                Pesan berhasil dikirim. Terima kasih sudah menghubungi saya.
              </div>
            )}

            {status === "error" && errorMessage && (
              <div
                role="alert"
                className="mb-6 rounded-[8px] border border-line-strong bg-surface-2 px-4 py-3 text-sm text-ink"
              >
                <strong className="font-semibold text-accent-text">
                  Perhatian:
                </strong>{" "}
                {errorMessage}
              </div>
            )}

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-nama"
                  className="block text-sm font-medium text-ink"
                >
                  Nama Lengkap
                </label>
                <input
                  id="contact-nama"
                  name="nama"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={FIELD_LIMITS.name}
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama Anda"
                  className="mt-2 block min-h-[48px] w-full rounded-[8px] border border-line-strong bg-canvas px-4 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-accent-text focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-ink"
                >
                  Alamat Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={FIELD_LIMITS.email}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@domain.com"
                  className="mt-2 block min-h-[48px] w-full rounded-[8px] border border-line-strong bg-canvas px-4 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-accent-text focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-comment"
                  className="block text-sm font-medium text-ink"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-comment"
                  name="comment"
                  rows={5}
                  required
                  maxLength={FIELD_LIMITS.comment}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Ceritakan singkat topik diskusi, proyek, atau kesempatan kolaborasi."
                  className="mt-2 block w-full rounded-[8px] border border-line-strong bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-accent-text focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <MagneticWrap>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-sheen inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-accent-solid px-6 text-sm font-semibold text-white hover:bg-accent-solid-hover disabled:opacity-70"
                  >
                    {status === "loading" ? "Mengirim Pesan..." : "Kirim Pesan"}
                  </button>
                </MagneticWrap>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
