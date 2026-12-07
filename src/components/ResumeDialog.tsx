import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { personal } from "../data/personal";
import { ButtonLink } from "./ui/ButtonLink";

const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * Floating résumé button, always visible in the bottom-left corner.
 * Opens the PDF in a dialog with a preview and a download button.
 * Renders nothing when personal.resume is empty.
 */
export function ResumeDialog() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      // Return focus to the trigger after closing.
      triggerRef.current?.focus();
    };
  }, [open]);

  if (!personal.resume) return null;

  return (
    <>
      <motion.button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        className="tone-paper fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium text-fg shadow-lift transition-colors hover:border-fg/40 sm:bottom-8 sm:left-8"
      >
        <FileText size={16} className="text-accent" aria-hidden />
        Résumé
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="resume-backdrop"
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#0B1120]/60 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-dialog-title"
              className="tone-paper relative flex h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-line bg-bg text-fg shadow-2xl sm:h-[88vh] sm:rounded-3xl"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            >
              <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3 sm:gap-3 sm:px-6 sm:py-3.5">
                <h2 id="resume-dialog-title" className="mr-auto min-w-0 truncate text-[15px] font-semibold tracking-tight sm:text-base">
                  Rudra Patel — Résumé
                </h2>
                <ButtonLink href={personal.resume} variant="primary" download className="px-4 py-2 text-[13px]">
                  <Download size={15} /> Download<span className="hidden sm:inline">&nbsp;PDF</span>
                </ButtonLink>
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-line px-4 py-2 text-[13px] font-medium text-fg transition-colors hover:border-fg/40 sm:inline-flex"
                >
                  <ExternalLink size={14} /> Open in new tab
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close résumé"
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-fg transition-colors hover:bg-fg hover:text-bg"
                >
                  <X size={17} />
                </button>
              </div>

              <object data={`${personal.resume}#view=FitH`} type="application/pdf" className="min-h-0 flex-1 bg-bg-alt">
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center text-sm text-muted">
                  <p>Your browser can't preview the PDF here.</p>
                  <ButtonLink href={personal.resume} variant="primary" download>
                    <Download size={15} /> Download the résumé
                  </ButtonLink>
                </div>
              </object>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
