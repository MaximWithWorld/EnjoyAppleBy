export default function Contacts() {
  return (
    <section id="contacts" className="px-[22px] pt-16 pb-10 sm:pt-[88px] sm:pb-10">
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-10 sm:grid-cols-3">
        <div>
          <div className="mb-3 text-sm text-[#86868b]">Контакты</div>
          <div className="text-xl font-semibold tracking-[-0.02em] sm:text-[22px]">
            <a href="https://t.me/challengebrain" target="_blank" rel="noopener">
              Telegram @challengebrain
            </a>
          </div>
          <div className="mt-2 text-[17px]">
            <a href="tel:+375257788703" className="text-[#1d1d1f] no-underline hover:underline">
              +375 25 778 87 03
            </a>
          </div>
        </div>

        <div>
          <div className="mb-3 text-sm text-[#86868b]">Часы работы</div>
          <div className="flex justify-between border-b border-black/7 py-[7px] text-[17px]">
            <span>Пн — Пт</span>
            <span>10:00 — 21:00</span>
          </div>
          <div className="flex justify-between border-b border-black/7 py-[7px] text-[17px]">
            <span>Сб — Вс</span>
            <span>11:00 — 20:00</span>
          </div>
          <div className="mt-2.5 text-[15px] text-[#86868b]">Заявки в Telegram принимаем круглосуточно</div>
        </div>

        <div>
          <div className="mb-3 text-sm text-[#86868b]">Где работаем</div>
          <div className="text-[17px] leading-[1.5] sm:text-[19px]">
            Бобруйск — выезд к клиенту.
            <br />
            Беларусь и другие страны — удалённо.
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1000px] flex-wrap justify-between gap-4 border-t border-black/9 pt-[22px] text-[13px] text-[#86868b]">
        <span>EnjoyApple.by — настройка техники Apple</span>
        <span>Не является авторизованным сервисным центром Apple</span>
      </div>
    </section>
  );
}
