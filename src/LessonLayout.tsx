import type { ReactNode } from "react";
import ThemeToggle from "./ThemeToggle";

type LessonLayoutProps = {
  backLabel: string;
  missionLabel: string;
  onBack: () => void;
  children: ReactNode;
};

export default function LessonLayout({ backLabel, missionLabel, onBack, children }: LessonLayoutProps) {
  return (
    <main className="app-shell lesson-screen">
      <header className="topbar">
        <button className="back-button" onClick={onBack} type="button">{backLabel}</button>
        <a className="brand" href="/" onClick={(event) => event.preventDefault()}>
          <span className="brand-mark">CQ</span>
          <span>CODE<span className="brand-accent">QUEST</span></span>
        </a>
        <span className="beta-label">{missionLabel}</span>
        <ThemeToggle />
      </header>
      <section className="lesson-wrap">{children}</section>
    </main>
  );
}
