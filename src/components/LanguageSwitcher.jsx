import React from "react";
import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import useLang from "../hooks/useLang";

const LANGS = [
  { code: "ko", img: "/images/lang/ko.png", label: "한국어" },
  { code: "en", img: "/images/lang/en.png", label: "English" },
  { code: "zh", img: "/images/lang/zh.png", label: "中文" },
  { code: "ja", img: "/images/lang/ja.png", label: "日本語" },
];

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const currentLang = useLang(); // "ko" | "en" | "zh"  | "ja"
  console.log(currentLang);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const activeLang = LANGS.find((item) => item.code === currentLang);

  const handleSelect = (code) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };

  return (
    <div className="lang-dropdown" ref={containerRef}>
      <button
        type="button"
        className="lang-dropdown-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`언어 선택: ${activeLang.label}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <img src={activeLang.img} alt={activeLang.label} />
        <span className="lang-label">{activeLang.label}</span>
        <span className="lang-arrow" aria-hidden="true">
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && (
        <ul
          className="lang-dropdown-menu"
          role="listbox"
          aria-label="언어 목록"
        >
          {LANGS.map((lang) => (
            <li
              key={lang.code}
              role="option"
              aria-selected={currentLang === lang.code}
            >
              <button
                type="button"
                className={`lang-option ${currentLang === lang.code ? "active" : ""}`}
                onClick={() => handleSelect(lang.code)}
              >
                <img src={lang.img} alt={lang.label} />
                <span>{lang.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
    // <div className="lang-switcher">

    //   {LANGS.map((lang) => (
    //     <button
    //       key={lang.code}
    //       className={`lang-btn ${currentLang === lang.code ? "active" : ""}`}
    //       onClick={() => i18n.changeLanguage(lang.code)}
    //       aria-label={lang.label}
    //       type="button"
    //     >
    //       <img src={lang.img} alt={lang.label} />
    //     </button>
    //   ))}
    // </div>
  );
}

export default LanguageSwitcher;
