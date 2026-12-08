import AwardIcon from "./AwardIcon.jsx";

export default function AwardCard({ award, onSelect }) {
  return (
    <div className={`cva-card cva-card--${award.color}`}>
      <div className="cva-card__head">
        <span className="cva-card__icon">
          <AwardIcon />
        </span>
        <h2 className="cva-card__title">{award.title}</h2>
      </div>

      <ul className="cva-card__list">
        {award.companies.map((company) => {
          const hasPromo = company.images && company.images.length > 0;

          return (
            <li key={company.com}>
              {hasPromo ? (
                <button
                  type="button"
                  className="cva-company cva-company--link"
                  onClick={() => onSelect(company)}
                  aria-label={`${company.com} 홍보물 보기`}
                >
                  <span className="cva-company__text">
                    <span className="cva-company__com">{company.com}</span>
                    <span className="cva-company__person">{company.name}</span>
                  </span>
                  <span className="cva-company__more" aria-hidden="true">
                    홍보물
                  </span>
                </button>
              ) : (
                <div className="cva-company">
                  <span className="cva-company__text">
                    <span className="cva-company__com">{company.com}</span>
                    <span className="cva-company__person">{company.name}</span>
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
