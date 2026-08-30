const METRICS = [
  { value: "10–45", unit: "руб.", label: "за услугу" },
  { value: "15", unit: "мин.", label: "средний ответ на заявку" },
  { value: "10:00–21:00", unit: "", label: "ежедневно" },
];

export default function Hero() {
  return (
    <section className="mx-auto max-w-[820px] px-[22px] pt-16 pb-16 text-center sm:pt-[104px] sm:pb-[88px]">
      <div className="mb-3.5 text-[15px] font-medium text-[#0a66ff] sm:text-[19px]">
        Бобруйск · удалённо и с выездом
      </div>

      <h1 className="mx-0 mb-6 text-[40px] leading-[1.05] font-bold tracking-[-0.03em] text-balance sm:text-[84px] sm:leading-[1.02] sm:tracking-[-0.035em]">
        Настройка техники Apple. Без нервов.
      </h1>

      <p className="mx-auto mb-10 max-w-[620px] text-[17px] leading-[1.45] text-[#6e6e73] text-pretty sm:text-[22px]">
        Apple ID, сброс пароля, восстановление и перенос данных, переустановка macOS, установка
        приложений. Работаем удалённо или приезжаем к вам.
      </p>

      <div className="flex flex-col justify-center gap-3.5 sm:flex-row sm:flex-wrap">
        <a
          href="#lead"
          className="block rounded-full bg-[#0a66ff] px-8 py-[15px] text-center text-[17px] font-medium text-white no-underline hover:bg-[#0a4fc2] hover:text-white"
        >
          Оставить заявку
        </a>
        <a
          href="https://t.me/challengebrain"
          target="_blank"
          rel="noopener"
          className="block rounded-full border border-[rgba(10,102,255,0.35)] px-7 py-[15px] text-center text-[17px] font-medium text-[#0a66ff] no-underline hover:bg-[rgba(10,102,255,0.06)]"
        >
          Написать в Telegram
        </a>
      </div>

      <div className="mt-14 flex flex-wrap justify-center gap-8 sm:mt-[72px] sm:gap-[56px]">
        {METRICS.map((m) => (
          <div key={m.label}>
            <div className="text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">
              {m.value}
              {m.unit && <span className="text-[18px] font-normal text-[#86868b] sm:text-[20px]"> {m.unit}</span>}
            </div>
            <div className="mt-0.5 text-[15px] text-[#86868b]">{m.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
