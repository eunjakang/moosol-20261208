import { useEffect, useRef } from "react";

const promoSrc = (file) => `${import.meta.env.BASE_URL}promo/${file}`;

export default function PromoModal({ company, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    // ESC 키로 닫기
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);

    // 팝업이 떠 있는 동안 뒤 화면 스크롤 막기
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className="cva-promo-backdrop" onClick={onClose}>
      <div
        className="cva-promo-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cva-promo-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cva-promo-modal__head">
          <h3 id="cva-promo-title" className="cva-promo-modal__title">
            {company.com}
          </h3>
          <button
            ref={closeRef}
            type="button"
            className="cva-promo-modal__close"
            onClick={onClose}
            aria-label="닫기"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="cva-promo-modal__body">
          {company.images.map((file, i) => (
            <a
              key={file}
              //   href={promoSrc(file)}
              //   target="_blank"
              rel="noreferrer"
              className="cva-promo-modal__img-link"
              //   title="원본 크기로 보기"
            >
              <img
                src={promoSrc(file)}
                alt={`${company.name} 홍보물 ${company.images.length > 1 ? i + 1 : ""}`.trim()}
                loading="lazy"
              />
            </a>
          ))}
          {/* <p className="cva-promo-modal__hint">
            이미지를 누르면 원본 크기로 볼 수 있습니다.
          </p> */}
        </div>
      </div>
    </div>
  );
}
