"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./header.module.css";

const cities = ["Новокузнецк", "Кемерово", "Новосибирск"] as const;
const menuItems = ["Тренеры", "Чемпионаты", "Лагерь"] as const;

type HeaderProps = {
  city: string;
  onCityChange: (city: string) => void;
  onOpenLeadModal: () => void;
};

export function Header({
  city,
  onCityChange,
  onOpenLeadModal,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCityOpen, setIsCityOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }

      if (
        cityRef.current &&
        !cityRef.current.contains(event.target as Node)
      ) {
        setIsCityOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.wrap}`}>
        <Link aria-label="KUDRYASHOV PRO LAB" className={styles.brand} href="/">
          <div className={styles.logoFrame}>
            <Image
              alt="KUDRYASHOV PRO LAB"
              className={styles.logo}
              height={48}
              priority
              src="/logo.png"
              width={48}
            />
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandTitle}>KUDRYASHOV PRO LAB</span>
            <span className={styles.brandSubtitle}>Школа плавания</span>
          </div>
        </Link>

        <div className={styles.actions}>
          <nav aria-label="Основная навигация" className={styles.nav}>
            <Link className={`nav-link ${styles.navLink}`} href="/abonements">
              Абонементы
            </Link>
          </nav>

          <div className={styles.cityPicker} ref={cityRef}>
            <button
              aria-expanded={isCityOpen}
              className={`${styles.cityButton} secondary-button`}
              onClick={() => setIsCityOpen((value) => !value)}
              type="button"
            >
              <span className={styles.cityLabel}>Ваш город:</span>
              <span>{city}</span>
            </button>

            {isCityOpen ? (
              <div className={`${styles.dropdown} surface-card fade-up`}>
                {cities.map((item) => (
                  <button
                    className={styles.menuItem}
                    key={item}
                    onClick={() => {
                      onCityChange(item);
                      setIsCityOpen(false);
                    }}
                    type="button"
                  >
                    г. {item}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <button
            className={`primary-button ${styles.trialButton}`}
            onClick={onOpenLeadModal}
            type="button"
          >
            Пробное занятие
          </button>

          <div className={styles.menuCluster} ref={menuRef}>
            <button
              aria-expanded={isMenuOpen}
              className={styles.menuToggle}
              onClick={() => setIsMenuOpen((value) => !value)}
              type="button"
            >
              <span className={styles.burger} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>Меню</span>
              <span className={styles.separator} aria-hidden="true" />
              <span>Войти</span>
            </button>

            {isMenuOpen ? (
              <div
                className={`${styles.dropdown} ${styles.menuDropdown} surface-card fade-up`}
              >
                {menuItems.map((item) => (
                  <button className={styles.menuItem} key={item} type="button">
                    {item}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className={styles.mobileActions}>
            <button
              aria-expanded={isMenuOpen}
              className={styles.mobileMenuButton}
              onClick={() => setIsMenuOpen((value) => !value)}
              type="button"
            >
              <span className={styles.burger} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
            <button
              className={`primary-button ${styles.mobileTrialButton}`}
              onClick={onOpenLeadModal}
              type="button"
            >
              Записаться
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen ? (
        <div className={`container ${styles.mobileDropdownWrap}`}>
          <div className={`${styles.mobileDropdown} surface-card fade-up`}>
            <div className={styles.mobileMeta}>
              <span className={styles.mobileMetaLabel}>Ваш город: {city}</span>
              <div className={styles.mobileCities}>
                {cities.map((item) => (
                  <button
                    className={styles.mobileCityButton}
                    key={item}
                    onClick={() => onCityChange(item)}
                    type="button"
                  >
                    г. {item}
                  </button>
                ))}
              </div>
            </div>
            {menuItems.map((item) => (
              <button
                className={styles.menuItem}
                key={item}
                onClick={() => setIsMenuOpen(false)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
