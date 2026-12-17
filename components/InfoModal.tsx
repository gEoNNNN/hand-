"use client";

import { useRef } from "react";
import { Mail, X } from "lucide-react";
import Portal from "./Portal";
import { useStore } from "./StoreProvider";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { INFO_PAGES } from "@/lib/content";

export default function InfoModal() {
  const { infoKey, closeInfo } = useStore();
  const panelRef = useRef<HTMLDivElement>(null);
  const active = Boolean(infoKey);

  useFocusTrap(active, panelRef, closeInfo);

  if (!infoKey) return null;
  const page = INFO_PAGES[infoKey];
  if (!page) return null;

  return (
    <Portal>
      <div className="overlayRoot modalRoot">
        <button
          type="button"
          className="scrim"
          aria-label="Închide fereastra de informații"
          tabIndex={-1}
          onClick={closeInfo}
        />

        <div
          ref={panelRef}
          className="modal infoModal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-title"
          tabIndex={-1}
        >
          <header className="infoModalHeader">
            <div>
              <p className="eyebrow">{page.eyebrow}</p>
              <h2 id="info-title" className="infoModalTitle">
                {page.title}
              </h2>
            </div>
            <button
              type="button"
              className="iconButton infoModalClose"
              aria-label="Închide fereastra de informații"
              data-autofocus
              onClick={closeInfo}
            >
              <X size={22} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </header>

          <div className="infoModalBody">
            <p className="infoModalIntro">{page.intro}</p>
            {page.sections.map((section) => (
              <section className="infoSection" key={section.heading}>
                <h3>{section.heading}</h3>
                <p>{section.body}</p>
              </section>
            ))}
          </div>

          <footer className="infoModalFooter">
            <a className="btn btnPrimary infoModalContact" href="mailto:salut@dincasamare.md">
              Scrie-ne la salut@dincasamare.md
              <Mail size={16} strokeWidth={1.7} aria-hidden="true" />
            </a>
            <button type="button" className="btn btnGhost" onClick={closeInfo}>
              Închide
            </button>
          </footer>
        </div>
      </div>
    </Portal>
  );
}
