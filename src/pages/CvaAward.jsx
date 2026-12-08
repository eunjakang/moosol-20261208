import { useState } from "react";
import { EVENT_TITLE, awards, SPONSORS,  CVA_LINK } from "../data/cva/awards2026.js";
import AwardCard from "../components/cva/AwardCard.jsx";
import PromoModal from "../components/cva/PromoModal.jsx";
import "../styles/cva-award.css";

export default function CvaAward() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="cva-page">
      <section className="cva-panel">
        <a
          className="cva-shortcut"
          href={CVA_LINK}
          target="_blank"
          rel="noreferrer"
          aria-label="충남벤처협회 바로가기"
        >
          <img src={`${import.meta.env.BASE_URL}promo/cva.png`} alt="충남벤처협회" />
          <span className="cva-shortcut__text">바로가기</span>
        </a>
        <h1 className="cva-title">{EVENT_TITLE}</h1>
        <div className="cva-grid">
          {awards.map((award) => (
            <AwardCard key={award.title} award={award} onSelect={setSelected} />
          ))}
        </div>
        <footer className="cva-sponsors">
          {SPONSORS.map((s) => {
            const hasPromo = s.images && s.images.length > 0;
            return (
              <p key={s.label} className="cva-sponsors__item">
                <span className="cva-sponsors__label">{s.label}</span>
                {hasPromo ? (
                  <button
                    type="button"
                    className="cva-sponsors__value cva-sponsors__btn"
                    onClick={() =>
                      setSelected({
                        com: s.value,
                        name: s.value,
                        images: s.images,
                      })
                    }
                    aria-label={`${s.value} 홍보물 보기`}
                  >
                    {s.value}
                  </button>
                ) : (
                  <span className="cva-sponsors__value">{s.value}</span>
                )}
              </p>
            );
          })}
        </footer>
      </section>

      {selected && (
        <PromoModal company={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  );
}
