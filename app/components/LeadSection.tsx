"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const DEVICES = ["iPhone", "iPad", "Mac", "Другое"] as const;
type Device = (typeof DEVICES)[number];

type Status = "idle" | "sending" | "sent" | "error";

type Errors = Partial<Record<"name" | "phone", string>>;

function formatPhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("375")) digits = digits.slice(3);
  else if (digits.startsWith("80")) digits = digits.slice(2);
  digits = digits.slice(0, 9);

  let out = "+375";
  if (digits.length > 0) out += " " + digits.slice(0, 2);
  if (digits.length > 2) out += " " + digits.slice(2, 5);
  if (digits.length > 5) out += " " + digits.slice(5, 7);
  if (digits.length > 7) out += " " + digits.slice(7, 9);
  return out;
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return /^375(25|29|33|44)\d{7}$/.test(digits);
}

export default function LeadSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [device, setDevice] = useState<Device>("iPhone");
  const [comment, setComment] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const loadedAtRef = useRef<number | null>(null);
  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  function reset() {
    setName("");
    setPhone("");
    setDevice("iPhone");
    setComment("");
    setErrors({});
    setStatus("idle");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const nextErrors: Errors = {};
    if (name.trim().length < 2) nextErrors.name = "Введите имя (минимум 2 символа)";
    if (!isValidPhone(phone)) nextErrors.phone = "Проверьте номер: +375 XX XXX XX XX";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          device,
          comment: comment.trim().slice(0, 1000),
          company,
          source: typeof window !== "undefined" ? window.location.href : "",
          ts: loadedAtRef.current ?? Date.now(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "w-full box-border rounded-xl border border-white/16 bg-[#1d1d1f] px-[15px] py-[13px] text-base text-[#f5f5f7] placeholder:text-[#6e6e73]";

  return (
    <section id="lead" className="bg-[#1d1d1f] px-[22px] py-16 text-[#f5f5f7] sm:py-24">
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 items-start gap-10 sm:grid-cols-[0.85fr_1.15fr] sm:gap-16">
        <div>
          <h2 className="m-0 mb-4.5 text-[32px] font-bold tracking-[-0.03em] text-[#f5f5f7] sm:text-[48px]">
            Опишите задачу — ответим в Telegram
          </h2>
          <p className="m-0 mb-6 text-[17px] leading-[1.5] text-[#a1a1a6] sm:text-[19px]">
            Заявка уходит мастеру в Telegram сразу после отправки. Обычно отвечаем в течение 15
            минут в рабочие часы.
          </p>
          <a href="https://t.me/challengebrain" target="_blank" rel="noopener" className="text-[17px] text-[#4d9dff]">
            Или напишите напрямую: @challengebrain →
          </a>
        </div>

        <div className="rounded-[22px] bg-[#2c2c2e] p-6 sm:p-9">
          {status === "sent" ? (
            <div className="flex min-h-[280px] flex-col justify-center gap-4 sm:min-h-[320px]">
              <h3 className="m-0 text-[28px] font-semibold tracking-[-0.025em] text-[#f5f5f7] sm:text-[34px]">
                Заявка отправлена
              </h3>
              <p className="m-0 text-[17px] text-[#a1a1a6]">
                Мастер получил её в Telegram и ответит на указанный номер. Можно продолжить
                разговор сразу в мессенджере.
              </p>
              <a
                href="https://t.me/challengebrain"
                target="_blank"
                rel="noopener"
                className="mt-1.5 self-start rounded-full bg-[#0a66ff] px-[26px] py-[13px] text-base font-medium text-white no-underline hover:bg-[#0a4fc2] hover:text-white"
              >
                Открыть Telegram
              </a>
              <button
                type="button"
                onClick={reset}
                className="self-start bg-transparent px-0 py-1.5 text-[15px] text-[#4d9dff]"
              >
                Отправить ещё одну
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-name" className="mb-[7px] block text-sm text-[#a1a1a6]">
                    Имя
                  </label>
                  <input
                    id="lead-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Как к вам обращаться"
                    className={fieldClass}
                    style={errors.name ? { borderColor: "#ff453a" } : undefined}
                  />
                  {errors.name && <div className="mt-1.5 text-[13px] text-[#ff453a]">{errors.name}</div>}
                </div>

                <div>
                  <label htmlFor="lead-phone" className="mb-[7px] block text-sm text-[#a1a1a6]">
                    Телефон
                  </label>
                  <input
                    id="lead-phone"
                    value={phone}
                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                    onFocus={() => phone === "" && setPhone("+375 ")}
                    placeholder="+375 __ ___ __ __"
                    inputMode="tel"
                    className={fieldClass}
                    style={errors.phone ? { borderColor: "#ff453a" } : undefined}
                  />
                  {errors.phone && <div className="mt-1.5 text-[13px] text-[#ff453a]">{errors.phone}</div>}
                </div>

                <div className="col-span-1 sm:col-span-2">
                  <label className="mb-[9px] block text-sm text-[#a1a1a6]">Устройство</label>
                  <div className="flex flex-wrap gap-[9px]">
                    {DEVICES.map((d) => {
                      const on = device === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDevice(d)}
                          className="rounded-full px-[18px] py-[10px] text-[15px]"
                          style={{
                            fontWeight: on ? 500 : 400,
                            border: on ? "1px solid #0a66ff" : "1px solid rgba(255,255,255,0.18)",
                            background: on ? "#0a66ff" : "transparent",
                            color: "#f5f5f7",
                          }}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="col-span-1 sm:col-span-2">
                  <label htmlFor="lead-comment" className="mb-[7px] block text-sm text-[#a1a1a6]">
                    Комментарий
                  </label>
                  <textarea
                    id="lead-comment"
                    rows={3}
                    maxLength={1000}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Что нужно сделать: сброс пароля, Apple ID, перенос данных…"
                    className={`${fieldClass} resize-y`}
                  />
                </div>

                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: "-9999px",
                    width: 0,
                    height: 0,
                    overflow: "hidden",
                  }}
                >
                  <label htmlFor="lead-company">Компания</label>
                  <input
                    id="lead-company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                <div className="col-span-1 mt-1 flex flex-wrap items-center gap-5 sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full rounded-full bg-[#0a66ff] px-8 py-[15px] text-[17px] font-medium text-white disabled:opacity-70 sm:w-auto hover:bg-[#0a4fc2]"
                  >
                    {status === "sending" ? "Отправляем…" : "Отправить в Telegram"}
                  </button>
                  <span className="max-w-[250px] text-[13px] leading-[1.4] text-[#86868b]">
                    Нажимая кнопку, вы соглашаетесь на обработку контактных данных.
                  </span>
                </div>

                {status === "error" && (
                  <div className="col-span-1 text-[14px] text-[#ff453a] sm:col-span-2">
                    Не получилось отправить заявку. Напишите напрямую:{" "}
                    <a href="https://t.me/challengebrain" target="_blank" rel="noopener" className="text-[#4d9dff]">
                      @challengebrain
                    </a>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
