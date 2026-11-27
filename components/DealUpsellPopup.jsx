'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartContext';
import styles from './DealUpsellPopup.module.css';

export default function DealUpsellPopup({ deal }) {
  const { addDealToCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!deal?.id) return;

    const storageKey = `bm_deal_popup_seen_${deal.id}`;
    try {
      if (sessionStorage.getItem(storageKey)) return;
    } catch {}

    // Show after 3.5 seconds so customer first sees the product they landed on
    const timer = setTimeout(() => {
      setIsOpen(true);
      try {
        sessionStorage.setItem(storageKey, '1');
      } catch {}
    }, 3500);

    return () => clearTimeout(timer);
  }, [deal?.id]);

  if (!deal) return null;

  const coverImage = deal.image || deal.items?.[0]?.product_image || '';

  const handleClaimDeal = () => {
    addDealToCart(deal, 1, true);
    setIsOpen(false);
  };

  return (
    <>
      {/* Subtle inline pill on product page so user can reopen anytime */}
      <button
        type="button"
        className={styles.inlineTrigger}
        onClick={() => setIsOpen(true)}
      >
        <span className={styles.inlineBadge}>🔥 DEAL</span>
        <span className={styles.inlineText}>
          Save Rs {deal.savings.toLocaleString()} with <strong>{deal.title}</strong>
        </span>
        <span className={styles.inlineArrow}>View →</span>
      </button>

      {isOpen && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="deal-upsell-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
        >
          <div className={styles.modal}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setIsOpen(false)}
              aria-label="Close deal popup"
            >
              ×
            </button>

            <div className={styles.topTag}>
              🔥 SAVE RS {deal.savings.toLocaleString()} ({deal.discount_percent}% OFF)
            </div>

            {coverImage && (
              <div className={styles.imageWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={coverImage} alt={deal.title} className={styles.dealImage} />
                {deal.free_delivery && (
                  <span className={styles.freeDeliveryTag}>🚚 Free Delivery</span>
                )}
              </div>
            )}

            <h3 id="deal-upsell-title" className={styles.title}>
              {deal.title}
            </h3>

            {deal.description && (
              <p className={styles.description}>{deal.description}</p>
            )}

            {Array.isArray(deal.items) && deal.items.length > 0 && (
              <div className={styles.itemsList}>
                <span className={styles.itemsHeading}>Includes in this deal:</span>
                <ul>
                  {deal.items.map((item) => (
                    <li key={item.id || `${item.product_id}-${item.variant}`}>
                      <span className={styles.checkIcon}>✓</span>
                      <span>
                        {item.product_name}{' '}
                        <small className={styles.variantTag}>({item.variant})</small>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className={styles.priceRow}>
              <div>
                <span className={styles.dealPrice}>
                  Rs {deal.sale_total.toLocaleString()}
                </span>
                {deal.original_total > deal.sale_total && (
                  <span className={styles.originalPrice}>
                    Rs {deal.original_total.toLocaleString()}
                  </span>
                )}
              </div>
              {deal.free_delivery && !coverImage && (
                <span className={styles.freeDeliveryInline}>🚚 Free Delivery</span>
              )}
            </div>

            <div className={styles.ctaGroup}>
              <button
                type="button"
                className={styles.claimBtn}
                onClick={handleClaimDeal}
              >
                Claim Deal &amp; Add to Cart
              </button>
              <Link
                href={`/deals/${deal.id}`}
                className={styles.viewLink}
                onClick={() => setIsOpen(false)}
              >
                View Full Deal Details
              </Link>
              <button
                type="button"
                className={styles.dismissBtn}
                onClick={() => setIsOpen(false)}
              >
                No thanks, continue with single item
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
