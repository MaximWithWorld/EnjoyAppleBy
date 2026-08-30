import { IPHONE_IPAD_SERVICES, MAC_SERVICES, ServicePrice } from "@/lib/services";

function PriceCard({
  title,
  badge,
  rows,
}: {
  title: string;
  badge: string;
  rows: ServicePrice[];
}) {
  return (
    <div className="rounded-[22px] bg-white p-6 pb-[30px] sm:p-9 sm:px-[34px] sm:pb-[30px]">
      <div className="mb-[22px] flex items-center gap-3">
        <h3 className="m-0 text-2xl font-semibold tracking-[-0.02em] sm:text-[28px]">{title}</h3>
        <span className="rounded-full bg-[#f5f5f7] px-2.5 py-1 text-[13px] text-[#86868b]">{badge}</span>
      </div>
      <div>
        {rows.map((row, i) => (
          <div
            key={row.name}
            className={`flex justify-between gap-5 border-t border-black/7 py-3.5 text-base sm:text-[17px] ${
              i === rows.length - 1 ? "border-b" : ""
            }`}
          >
            <span>{row.name}</span>
            <span className="font-semibold whitespace-nowrap">{row.price} руб.</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PriceSection() {
  return (
    <section id="price" className="bg-[#f5f5f7] px-[22px] py-16 sm:py-24">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-14 text-center">
          <h2 className="m-0 mb-3.5 text-[32px] font-bold tracking-[-0.03em] sm:text-[52px]">
            Услуги и цены
          </h2>
          <p className="m-0 text-base text-[#6e6e73] sm:text-[19px]">
            Цены в белорусских рублях за одну услугу. Уточнение задачи — бесплатно.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <PriceCard title="iPhone / iPad" badge="iOS · iPadOS" rows={IPHONE_IPAD_SERVICES} />
          <PriceCard title="Mac" badge="macOS" rows={MAC_SERVICES} />
        </div>
      </div>
    </section>
  );
}
