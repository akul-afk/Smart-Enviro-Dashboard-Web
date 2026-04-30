"use client";

import React, { useState, useEffect, useRef } from "react";
import { Zap, Shield, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./TacticalCard.module.css";

const TacticalCard = ({
  className = "",
  title = "TACTICAL SYSTEM",
  description = "High-performance brutalist design with dynamic theme transitions",
  icon = <Zap className="w-8 h-8" />,
}) => {
  const [theme, setTheme] = useState("primary");
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const cardRef = useRef(null);

  const themes = {
    primary: {
      bg: "#88aaee",
      border: "#000",
      text: "#000",
      shadow: "8px 8px 0px 0px #000",
    },
    secondary: {
      bg: "#ff6b35",
      border: "#000",
      text: "#fff",
      shadow: "8px 8px 0px 0px #000",
    },
    tertiary: {
      bg: "#00ff88",
      border: "#000",
      text: "#000",
      shadow: "8px 8px 0px 0px #000",
    },
  };

  const cycleTheme = () => {
    setTheme((prev) => {
      if (prev === "primary") return "secondary";
      if (prev === "secondary") return "tertiary";
      return "primary";
    });
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x, y });
      }
    };

    const card = cardRef.current;
    if (card) {
      card.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (card) {
        card.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  const currentTheme = themes[theme];

  return (
    <div
      ref={cardRef}
      className={cn(styles.card, className)}
      style={{
        border: `4px solid ${currentTheme.border}`,
        boxShadow: currentTheme.shadow,
        background: `linear-gradient(135deg, 
          ${currentTheme.bg} 0%, 
          ${currentTheme.bg} ${mousePosition.x}%, 
          ${theme === "primary" ? themes.secondary.bg : theme === "secondary" ? themes.tertiary.bg : themes.primary.bg} ${mousePosition.x}%, 
          ${theme === "primary" ? themes.secondary.bg : theme === "secondary" ? themes.tertiary.bg : themes.primary.bg} 100%)`,
      }}
    >
      <div className={styles.overlay}>
        <div
          className="absolute w-full h-full transition-all duration-500 ease-out"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
              ${theme === "primary" ? themes.secondary.bg : theme === "secondary" ? themes.tertiary.bg : themes.primary.bg} 0%, 
              transparent 50%)`,
            opacity: 0.6,
          }}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <div
            className={styles.iconBox}
            style={{
              borderColor: currentTheme.border,
              boxShadow: "2px 2px 0px 0px " + currentTheme.border,
            }}
          >
            {icon}
          </div>
          <button
            onClick={cycleTheme}
            className={styles.switchBtn}
          >
            SWITCH
          </button>
        </div>

        <h2
          className={styles.title}
          style={{ color: currentTheme.text }}
        >
          {title}
        </h2>

        <p
          className={styles.description}
          style={{ color: currentTheme.text }}
        >
          {description}
        </p>

        <div className={styles.featureGrid}>
          {[
            { icon: <Shield size={20} />, label: "SECURE" },
            { icon: <Zap size={20} />, label: "FAST" },
            { icon: <Rocket size={20} />, label: "POWER" },
          ].map((item, idx) => (
            <div
              key={idx}
              className={styles.featureItem}
              style={{
                borderColor: currentTheme.border,
                boxShadow: "2px 2px 0px 0px " + currentTheme.border,
              }}
            >
              {item.icon}
              <span className={styles.featureLabel}>{item.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.actionRow}>
          <button className={styles.deployBtn}>
            DEPLOY
          </button>
          <button className={styles.abortBtn}>
            ABORT
          </button>
        </div>

        <div
          className={styles.statusPanel}
          style={{ borderColor: currentTheme.border }}
        >
          <div className={styles.statusRow}>
            <span className={styles.statusLabel}>STATUS:</span>
            <span className={cn(styles.statusValue, styles.statusOperational)}>OPERATIONAL</span>
          </div>
          <div className={styles.statusRow}>
            <span className={styles.statusLabel}>THEME:</span>
            <span className={cn(styles.statusValue, "uppercase")}>{theme}</span>
          </div>
          <div className={styles.statusRow}>
            <span className={styles.statusLabel}>POSITION:</span>
            <span className={styles.statusValue}>
              X:{mousePosition.x.toFixed(0)} Y:{mousePosition.y.toFixed(0)}
            </span>
          </div>
        </div>
      </div>

      <div className={cn(styles.corner, styles.tl)} style={{ borderColor: currentTheme.border }} />
      <div className={cn(styles.corner, styles.tr)} style={{ borderColor: currentTheme.border }} />
      <div className={cn(styles.corner, styles.bl)} style={{ borderColor: currentTheme.border }} />
      <div className={cn(styles.corner, styles.br)} style={{ borderColor: currentTheme.border }} />
    </div>
  );
};

export default TacticalCard;
