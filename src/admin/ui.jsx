import { useEffect, useRef, useState } from "react";
import { MoreHorizontal, X } from "lucide-react";

/**
 * Shimmer skeleton loader for admin tables.
 */
export function AdminSkeletonTable({ rows = 5 }) {
  return (
    <div className="admin-skeletons" aria-busy="true" aria-label="Cargando datos">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="admin-skeleton-row">
          <div className="skel-box" style={{ width: 40, height: 40, flexShrink: 0 }} />
          <div style={{ flex: 1, display: "grid", gap: 6 }}>
            <div className="skel-box" style={{ width: `${52 - (i % 3) * 8}%`, height: 13 }} />
            <div className="skel-box" style={{ width: `${30 + (i % 2) * 10}%`, height: 10 }} />
          </div>
          <div className="skel-box" style={{ width: 72, height: 22, borderRadius: 9999 }} />
          <div className="skel-box" style={{ width: 64, height: 28 }} />
        </div>
      ))}
    </div>
  );
}

/**
 * Slide-over Drawer (Sheet) for clean forms without rigid page blocks.
 */
export function AdminDrawer({ open, title, subtitle, onClose, children, footer }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div className="admin-modal-backdrop" onClick={onClose} />
      <aside className="admin-drawer" role="dialog" aria-modal="true" aria-label={title}>
        <div className="admin-drawer__head">
          <div>
            <h3>{title}</h3>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar panel">
            <X size={18} />
          </button>
        </div>
        <div className="admin-drawer__body">{children}</div>
        {footer && <div className="admin-drawer__foot">{footer}</div>}
      </aside>
    </>
  );
}

/**
 * Three-dot dropdown menu for secondary row actions (Duplicar, Desactivar, Eliminar, etc.).
 */
export function RowActionMenu({ items = [], disabled = false, label = "Más acciones" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!items.length) return null;

  return (
    <div className="row-menu" ref={ref}>
      <button
        type="button"
        className="row-menu__trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
      >
        <MoreHorizontal size={17} />
      </button>
      {open && (
        <div className="row-menu__popover" role="menu">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                className={`row-menu__item ${item.danger ? "row-menu__item--danger" : ""}`}
                disabled={item.disabled}
                onClick={() => {
                  setOpen(false);
                  item.onClick?.();
                }}
              >
                {Icon && <Icon size={14} aria-hidden="true" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
