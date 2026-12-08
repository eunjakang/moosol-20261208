import React from "react";
import { Link } from "react-router-dom";
import "../styles/tech-protect.css";

const TARGETS = [
  "「중소기업기본법」 제2조에 따른 중소기업",
  "상생협력기금 연계(상생형): 출연기업이 추천한 협력 중소기업",
  "선도기업 육성사업 연계(바우처형): 기술보호 바우처 지원사업에 선정된 중소기업",
];

const SUPPORTS = [
  {
    type: "자체관리형",
    limit: "최대 5천만원",
    rate: "총 사업비의 80%",
    period:
      "최대 4개월 (단, SW 라이선스 및 온프레미스 구독형 서비스는 최대 24개월까지 인정)",
    content:
      "보안 장비 도입·구매, 보안 시스템 구축 및 컨설팅, 보안 소프트웨어 라이선스 구매(1회성/기간제), 온프레미스 구독형 보안 서비스 구매 (SECaaS 구독료 제외)",
  },
  {
    type: "위탁관리형",
    limit: "최대 3천만원",
    rate: "-",
    period: "SECaaS 제공기간 최대 24개월",
    content:
      "SECaaS 복합 패키지 이용료(12개월/24개월 단위) — 최소 2개 이상의 보안 서비스와 보안컨설팅·기술지원 포함",
  },
];

const NOTES = [
  "위탁관리형에서 단일 SECaaS 이용도 가능하나 복합 패키지 과제를 우선 지원합니다. 온프레미스 장비·라이선스 구매는 제외됩니다.",
  "출입통제 및 지문인식 등 단순 물리적 보안 장비비는 기업이 자체 부담합니다.",
  "선도기업 육성사업 연계(바우처형) 기업은 기술보호 바우처 지원사업의 바우처 한도에 따라 지원됩니다.",
];

const APPLY = [

  "제출서류: 사업신청서 및 계획서, 사업자등록증, 청렴·보안 서약서 등",
];

// 신청 문의 연락처 (직접 입력, 비워 두면 해당 줄은 안 보임)
const CONTACT = {
  name: "정한별 프로",
  phone: "010-3162-2149", // 예: "02-0000-0000"
  email: "wjdzmsquf@moosol.co.kr", // 예: "name@moosol.co.kr"
};

export default function TechProtect() {
  return (
    <main className="tp-page">
      <div className="tp-inner">
        <div className="tp-hero">
            <span className="tp-badge">중소기업 지원사업</span>
            <h1 className="tp-title">
                기술유출방지시스템 <em>구축지원</em>
            </h1>
            <p className="tp-lead">
                우수기술을 보유하고 있는 중소기업을 대상으로 기술유출 가능성을
                정밀 진단하고 대책수립을 설계하며, 기업환경에 적합한 보안 시스템
                구축을 지원합니다.
            </p>
        </div>

        <section className="tp-section">
          <h2 className="tp-h2">지원 대상</h2>
          <ul className="tp-list">
            {TARGETS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="tp-section">
          <h2 className="tp-h2">지원 내용</h2>
          <div className="tp-cards">
            {SUPPORTS.map((s) => (
              <article key={s.type} className="tp-card">
                <h3 className="tp-card__type">{s.type}</h3>
                <p className="tp-card__limit">{s.limit}</p>
                <dl className="tp-dl">
                  <dt>지원 내용</dt>
                  <dd>{s.content}</dd>
                  <dt>지원비율</dt>
                  <dd>{s.rate}</dd>
                  <dt>과제기간</dt>
                  <dd>{s.period}</dd>
                </dl>
              </article>
            ))}
          </div>
          <ul className="tp-notes">
            {NOTES.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>

        <section className="tp-section">
          <h2 className="tp-h2">신청 방법</h2>
          <p className="tp-contact__name">{CONTACT.name}</p>
            {(CONTACT.phone || CONTACT.email) && (
                <ul className="tp-contact__info">
                {CONTACT.phone && (
                    <li>
                    <span className="tp-contact__label">연락처</span>
                    <a href={`tel:${CONTACT.phone.replace(/[^0-9+]/g, "")}`}>
                        {CONTACT.phone}
                    </a>
                    </li>
                )} 
                {CONTACT.email && (
                    <li>
                    <span className="tp-contact__label">이메일</span>
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                    </li>
                )}
                </ul>
            )}
            <br />
          <ul className="tp-list">
            {APPLY.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

      </div>
    </main>
  );
}