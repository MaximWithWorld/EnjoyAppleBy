const FORMATS = [
  {
    kicker: "Удалённо",
    title: "Подключаемся и решаем онлайн",
    text: "Видеосвязь или удалённый доступ. Подходит для Apple ID, консультаций, установки приложений и настройки системы.",
    note: "Из любого города · оплата после работы",
  },
  {
    kicker: "Выезд",
    title: "Приезжаем к вам по Бобруйску",
    text: "С оборудованием мастера. Подходит для сброса пароля, восстановления устройства, переустановки macOS и переноса данных.",
    note: "Бобруйск · выезд в день обращения",
  },
];

export default function FormatSection() {
  return (
    <section id="format" className="px-[22px] py-16 sm:py-24">
      <div className="mx-auto max-w-[1000px]">
        <h2 className="m-0 mb-10 text-center text-[32px] font-bold tracking-[-0.03em] sm:mb-12 sm:text-[52px]">
          Два способа получить помощь
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FORMATS.map((f) => (
            <div key={f.kicker} className="rounded-[22px] bg-[#f5f5f7] p-8 sm:p-9">
              <div className="mb-2.5 text-[15px] font-medium text-[#0a66ff]">{f.kicker}</div>
              <h3 className="m-0 mb-3.5 text-[26px] font-semibold tracking-[-0.025em] sm:text-[32px]">
                {f.title}
              </h3>
              <p className="m-0 mb-4.5 text-[17px] leading-[1.5] text-[#6e6e73]">{f.text}</p>
              <div className="text-[15px] text-[#86868b]">{f.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
