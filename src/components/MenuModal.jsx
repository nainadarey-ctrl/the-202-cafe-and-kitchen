import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import {
  menuCategories,
  menuFootnotes,
  menuLegend,
  menuSheetImage,
} from '../data/menuData';
import { BadgeMark, DietaryMark, LegendIcon } from './MenuIcons';

export function MenuModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const breakfast = menuCategories[0];

  return (
    <dialog
      ref={dialogRef}
      className="editorial-dialog"
      aria-labelledby="full-menu-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="menu-modal">
        <div className="menu-modal__header">
          <div>
            <h2 id="full-menu-modal-title" className="menu-modal__title">
              All-Day Breakfast — Printed Menu
            </h2>
            <p className="menu-modal__sub">
              The 202 Cafe &amp; Kitchen · All prices in INR
            </p>
          </div>
          <button
            type="button"
            className="menu-modal__close"
            onClick={onClose}
            aria-label="Close full menu"
          >
            <X size={17} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="menu-modal__body">
          <div className="menu-modal__sheet">
            <img
              src={menuSheetImage.src}
              alt={menuSheetImage.alt}
              width={719}
              height={1020}
            />
          </div>

          <div>
            {breakfast.items.map((item) => (
              <article key={item.id} className="menu-row">
                <div className="menu-row__line">
                  <div className="menu-row__name-wrap">
                    <h4 className="menu-row__name">{item.name}</h4>
                    <DietaryMark type={item.dietary} />
                    {item.badges.map((badge) => (
                      <BadgeMark key={badge} type={badge} />
                    ))}
                  </div>
                  <span className="menu-row__price">₹{item.price}</span>
                </div>
                {item.choice && <p className="menu-row__choice">{item.choice}</p>}
                {item.description && (
                  <p className="menu-row__desc">{item.description}</p>
                )}
                {item.addOns && (
                  <div className="menu-row__addons">
                    {item.addOns.map((addon) => (
                      <span key={addon}>{addon}</span>
                    ))}
                  </div>
                )}
              </article>
            ))}

            <div className="menu-ledger__legend" style={{ marginTop: '1.5rem' }}>
              {menuLegend.map((entry) => (
                <span key={entry.key} className="menu-ledger__legend-item">
                  <LegendIcon legendKey={entry.key} />
                  <span>{entry.label}</span>
                </span>
              ))}
            </div>
            <p
              className="menu-ledger__notes"
              style={{ textAlign: 'center', marginTop: '0.75rem' }}
            >
              {menuFootnotes.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
