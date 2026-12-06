import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useT } from "@/i18n/langue";

/** Bloque le défilement de la page tant qu'une fenêtre est ouverte. */
export function useVerrouDefilement(actif = true) {
  useEffect(() => {
    if (!actif) return;
    const html = document.documentElement;
    const avant = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = avant;
    };
  }, [actif]);
}

/*
  La fenêtre des annonces Airbnb : fond assombri, boîte blanche aux coins arrondis, croix en
  haut à gauche ; sur téléphone, elle monte du bas de l'écran. Échap ou un clic à côté ferme.
  `fermer` doit être stable (useCallback), sinon le focus repartirait sur la croix à chaque rendu.
*/
export default function Fenetre({ titre, fermer, large = false, children }: { titre: string; fermer: () => void; large?: boolean; children: ReactNode }) {
  const t = useT();
  const croix = useRef<HTMLButtonElement>(null);
  useVerrouDefilement();

  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    croix.current?.focus({ preventScroll: true });
    const touche = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermer();
    };
    window.addEventListener("keydown", touche);
    return () => {
      window.removeEventListener("keydown", touche);
      avant?.focus?.({ preventScroll: true });
    };
  }, [fermer]);

  return (
    <div className="lgt-fenetre" data-lenis-prevent onMouseDown={(e) => e.target === e.currentTarget && fermer()}>
      <div className={`lgt-fenetre__boite${large ? " lgt-fenetre__boite--large" : ""}`} role="dialog" aria-modal="true" aria-label={titre}>
        <div className="lgt-fenetre__haut">
          <button ref={croix} type="button" className="lgt-rond" onClick={fermer} aria-label={t("Fermer")}>
            <X size={18} strokeWidth={2} />
          </button>
        </div>
        <div className="lgt-fenetre__corps">{children}</div>
      </div>
    </div>
  );
}
