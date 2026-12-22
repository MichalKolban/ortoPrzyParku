"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Popup.module.css";

const STORAGE_KEY = "closureNotice_20261223";
const FADE_MS = 300;

export const Popup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const closeTimer = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (new Date() > new Date("2027-01-07T23:59:59")) return;
    try {
      const today = new Date().toISOString().slice(0, 10);
      if (localStorage.getItem(STORAGE_KEY) === today) return;
      localStorage.setItem(STORAGE_KEY, today);
    } catch {}
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const raf = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(raf);
  }, [isOpen]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const handleClose = () => {
    setIsVisible(false);
    closeTimer.current = setTimeout(() => setIsOpen(false), FADE_MS);
  };

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => e.key === "Escape" && handleClose();
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className={`${styles.overlay} ${isVisible ? styles.overlayVisible : ""}`}
      onClick={handleClose}
    >
      <div
        className={styles.popup}
        role="dialog"
        aria-modal="true"
        aria-labelledby="closure-notice-title"
        aria-describedby="closure-notice-text"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          className={styles.closeButton}
          onClick={handleClose}
          aria-label="Zamknij"
        >
          ×
        </button>

        <Image
          className={styles.logo}
          src="/logo.png"
          width={120}
          height={75}
          alt="Ortodoncja przy parku Logo"
        />

        <h2 id="closure-notice-title" className={styles.title}>
          Drodzy Pacjenci!
        </h2>

        <p id="closure-notice-text" className={styles.text}>
          Uprzejmie informujemy, że w dniach
        </p>
        <p className={styles.date}>23.12.2026 – 06.01.2027</p>
        <p className={styles.text}>
          gabinet w Szczecinie oraz Myśliborzu będzie nieczynny z powodu
          przerwy świątecznej.
        </p>
        <p className={styles.text} style={{ marginTop: "12px" }}>
          Zapraszamy ponownie{" "}
          <span className={styles.returnDate}>07.01.2027</span>{" "}
          w standardowych godzinach pracy.
        </p>
        <p className={styles.text} style={{ marginTop: "20px" }}>
          Życzymy Państwu zdrowych i spokojnych Świąt!
        </p>
        <p className={styles.teamName}>
          Zespół Ortodoncji Przy Parku
        </p>
        <div className={styles.actions}>
          <button className={styles.confirmButton} onClick={handleClose}>
            Zamknij
          </button>
        </div>
      </div>
    </div>
  );
};
