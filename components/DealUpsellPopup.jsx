'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartContext';
import styles from './DealUpsellPopup.module.css';

export default function DealUpsellPopup({ deal, popupConfig }) {
  const { addDealToCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const isEnabled = popupConfig?.enabled !== false;
  const badgeText = popupConfig?.badge_text?.trim() || 'Famous Deal • Save Money';
  const buttonText = popupConfig?.button_text?.trim() || 'Claim Deal';
  const inlineText = popupConfig?.inline_text?.trim() || 'Save more with our Combo Deal:';
  const delayMs = Math.max(0, Number(popupConfig?.delay_seconds ?? 3.5) * 1000);

  useEffect(() => {
    if (!deal?.id || !isEnabled) return;

    const storageKey = `bm_deal_popup_seen_${deal.id}`;
    try {
      if (sessionStorage.getItem(storageKey)) return;
    } catch {}

    // Show non-blocking notification after configured delay
    const timer = setTimeout(() => {
      setIsOpen(true);
      try {
        sessionStorage.setItem(storageKey, '1');
      } catch {}
    }, delayMs);

    return () => clearTimeout(timer);
  }, [deal?.id, isEnabled, delayMs]);

  if (!deal || !isEnabled) return null;

  const coverImage = deal.image || deal.items?.[0]?.product_image || '';

  const handleClaimDeal = () => {
    addDealToCart(deal, 1, true);
    setIsOpen(false);
  };

  return (
    <>
      {/* Subtle inline pill on product page so user can open notification anytime */}
      <button
        type="button"
        className={styles.inlineTrigger}
        onClick={() => setIsOpen(true)}
      >
        <span className={styles.inlineBadge}>🔥 DEAL</span>
        <span className={styles.inlineText}>
          {inlineText} <strong>{deal.title}</strong> (Save Rs {deal.savings.toLocaleString()})
        </span>
        <span className={styles.inlineArrow}>View →</span>
      </button>

      {/* Non-blocking floating notification card */}
      {isOpen && (
        <aside
          className={styles.toast}
          role="region"
          aria-label="Special Deal Notification"
        >
          <div className={styles.toastHeader}>
            <span className={styles.topTag}>
              🔥 {badgeText} • SAVE RS {deal.savings.toLocaleString()}
            </span>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setIsOpen(false)}
              aria-label="Dismiss deal notification"
            >
              ×
            </button>
          </div>

          <div className={styles.toastBody}>
            {coverImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={coverImage} alt={deal.title} className={styles.thumb} />
            )}

            <div className={styles.info}>
              <h4 className={styles.title}>{deal.title}</h4>
              {Array.isArray(deal.items) && deal.items.length > 0 && (
                <p className={styles.itemsSummary}>
                  {deal.items.map((i) => `${i.product_name} (${i.variant})`).join(' + ')}
                </p>
              )}
              <div className={styles.priceRow}>
                <span className={styles.dealPrice}>
                  Rs {deal.sale_total.toLocaleString()}
                </span>
                {deal.original_total > deal.sale_total && (
                  <span className={styles.originalPrice}>
                    Rs {deal.original_total.toLocaleString()}
                  </span>
                )}
                {deal.free_delivery && (
                  <span className={styles.freeTag}>Free Delivery</span>
                )}
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.claimBtn}
              onClick={handleClaimDeal}
            >
              {buttonText}
            </button>
            <Link
              href={`/deals/${deal.id}`}
              className={styles.viewLink}
              onClick={() => setIsOpen(false)}
            >
              Details
            </Link>
          </div>
        </aside>
      )}
    </>
  );
}
