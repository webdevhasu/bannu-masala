'use client';
import { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faCircleCheck, faPenToSquare, faImage, faXmark } from '@fortawesome/free-solid-svg-icons';
import styles from './page.module.css';

function getInitials(name) {
  if (!name) return 'BM';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function ReviewsSection({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [visibleCount, setVisibleCount] = useState(8);
  const [showForm, setShowForm] = useState(false);
  // Image upload state
  const [selectedFiles, setSelectedFiles] = useState([]); // [{file, preview}]
  const [uploadingImages, setUploadingImages] = useState(false);
  const fileInputRef = useRef(null);

  const MAX_IMAGES = 2;

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      if (res.ok) {
        setReviews(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Failed to fetch reviews', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setSuccessMessage('');

    if (!name.trim()) {
      alert('Please enter your name');
      return;
    }
    if (!comment.trim()) {
      alert('Please write your review comment');
      return;
    }

    setSubmitting(true);
    try {
      // Step 1: upload images if any
      let imageUrls = [];
      if (selectedFiles.length > 0) {
        setUploadingImages(true);
        const fd = new FormData();
        selectedFiles.forEach(({ file }) => fd.append('images', file));
        const uploadRes = await fetch('/api/reviews/upload', { method: 'POST', body: fd });
        const uploadData = await uploadRes.json();
        setUploadingImages(false);
        if (!uploadRes.ok) {
          alert(uploadData.error || 'Image upload failed');
          setSubmitting(false);
          return;
        }
        imageUrls = uploadData.urls || [];
      }

      // Step 2: submit review with image URLs
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating, comment, reviewer_name: name, name, phone,
          product_id: productId, images: imageUrls,
        }),
      });

      const result = await res.json();
      if (res.ok) {
        setComment('');
        setName('');
        setPhone('');
        setRating(5);
        setSelectedFiles([]);
        setSuccessMessage(
          result.verified
            ? 'Shukriya! Aapka verified review website par display ho gaya hai.'
            : 'Shukriya! Aapka review website par display ho gaya hai.'
        );
        await fetchReviews();
      } else {
        alert(result.error || 'Failed to submit review');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to submit review');
    } finally {
      setSubmitting(false);
      setUploadingImages(false);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    const remaining = MAX_IMAGES - selectedFiles.length;
    if (remaining <= 0) return;

    const newFiles = files.slice(0, remaining).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setSelectedFiles((prev) => [...prev, ...newFiles]);
    // Reset input so same file can be re-selected if removed
    e.target.value = '';
  };

  const removeFile = (idx) => {
    setSelectedFiles((prev) => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[idx].preview);
      updated.splice(idx, 1);
      return updated;
    });
  };

  const hasReviews = reviews.length > 0;
  const avgRating = hasReviews
    ? (reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / reviews.length).toFixed(1)
    : '0.0';

  return (
    <div className={styles.reviewsContainer}>
      <div className={styles.reviewsHeader}>
        <div>
          <span className={styles.reviewsEyebrow}>CUSTOMER OPINIONS</span>
          <h2 className={styles.reviewsTitle}>Customer Reviews &amp; Ratings</h2>
        </div>
        <button
          type="button"
          className={styles.writeReviewToggleBtn}
          onClick={() => setShowForm(!showForm)}
        >
          <FontAwesomeIcon icon={faPenToSquare} />
          {showForm ? 'Hide Form' : 'Write a Review'}
        </button>
      </div>

      {/* Trust Rating Summary Card */}
      <div className={styles.ratingSummaryCard}>
        <div className={styles.ratingBigScoreCol}>
          <span className={styles.bigRatingScore}>{hasReviews ? avgRating : '—'}</span>
          <div className={styles.summaryStars}>
            {[1, 2, 3, 4, 5].map((s) => (
              <span
                key={s}
                className={
                  hasReviews && s <= Math.round(Number(avgRating))
                    ? styles.summaryStarFilled
                    : styles.summaryStarEmpty
                }
              >
                ★
              </span>
            ))}
          </div>
          <span className={styles.summaryCountText}>
            {hasReviews
              ? `Based on ${reviews.length} verified customer review${reviews.length > 1 ? 's' : ''}`
              : 'No reviews yet — be the first to rate!'}
          </span>
        </div>

        <div className={styles.ratingPerksCol}>
          <div className={styles.ratingPerkItem}>
            <span className={styles.perkIcon}>⭐</span>
            <div>
              <strong>Pure KPK Spices:</strong>
              <p>Authentic traditional recipes made from freshly selected spices.</p>
            </div>
          </div>
          <div className={styles.ratingPerkItem}>
            <span className={styles.perkIcon}>🛡️</span>
            <div>
              <strong>Verified Purchases:</strong>
              <p>Real customer experiences and honest feedback across Pakistan.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Review Form Drawer / Box */}
      {showForm && (
        <div className={styles.reviewFormBox}>
          <div className={styles.formHeader}>
            <h3>Share Your Experience</h3>
            <p>Tell us how this Bannu Masala blend enhanced your dish!</p>
          </div>

          {successMessage && (
            <div className={styles.reviewSuccess}>
              <FontAwesomeIcon icon={faCircleCheck} /> {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmitReview}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Your Name *</label>
                <input
                  type="text"
                  className={styles.reviewInput}
                  placeholder="e.g. Hassan Irfan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Phone / WhatsApp (Optional for verification)</label>
                <input
                  type="tel"
                  className={styles.reviewInput}
                  placeholder="0300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.ratingSelectWrap}>
              <label className={styles.formLabel}>Your Rating *</label>
              <div className={styles.interactiveStars}>
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = hoverRating ? star <= hoverRating : star <= rating;
                  return (
                    <button
                      key={star}
                      type="button"
                      className={`${styles.starBtn} ${active ? styles.starBtnActive : ''}`}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      aria-label={`${star} star`}
                    >
                      ★
                    </button>
                  );
                })}
                <span className={styles.ratingLabelText}>
                  {hoverRating || rating} out of 5 Stars
                </span>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Your Review / Recipe Feedback *</label>
              <textarea
                className={styles.reviewTextarea}
                rows={4}
                placeholder="Khushboo aur zaika kaisa laga? Recipe mein results kaisay thay..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            {/* Image upload — max 2, low quality */}
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>
                Photos (Optional — max {MAX_IMAGES})
              </label>
              <div className={styles.reviewImageUploadRow}>
                {selectedFiles.map((item, idx) => (
                  <div key={idx} className={styles.reviewImgThumbWrap}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.preview} alt="preview" className={styles.reviewImgThumb} />
                    <button
                      type="button"
                      className={styles.reviewImgRemoveBtn}
                      onClick={() => removeFile(idx)}
                      aria-label="Remove image"
                    >
                      <FontAwesomeIcon icon={faXmark} />
                    </button>
                  </div>
                ))}
                {selectedFiles.length < MAX_IMAGES && (
                  <button
                    type="button"
                    className={styles.reviewImgAddBtn}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <FontAwesomeIcon icon={faImage} />
                    <span>Add Photo</span>
                  </button>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                style={{ display: 'none' }}
                onChange={handleFileSelect}
              />
              <p className={styles.reviewImgHint}>JPG/PNG/WEBP • Max 5MB each</p>
            </div>

            <button type="submit" className={styles.submitReviewBtn} disabled={submitting || uploadingImages}>
              {uploadingImages ? 'Uploading photos...' : submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className={styles.reviewsList}>
        {loading ? (
          <div className={styles.loadingReviews}>
            <p>Loading authentic customer reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className={styles.emptyReviews}>
            <p className={styles.emptyTitle}>No reviews published yet for this blend.</p>
            <p className={styles.emptySub}>
              Be the first to share your review! Click &quot;Write a Review&quot; above to let other food lovers know your experience.
            </p>
          </div>
        ) : (
          <>
            {reviews.slice(0, visibleCount).map((review) => (
              <div key={review.id} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <div className={styles.reviewUser}>
                    <div className={styles.avatarCircle}>
                      {getInitials(review.reviewer_name)}
                    </div>
                    <div>
                      <div className={styles.reviewerNameRow}>
                        <span className={styles.reviewerName}>{review.reviewer_name}</span>
                        {review.is_verified && (
                          <span className={styles.verifiedBadge} title="Verified Order">
                            <FontAwesomeIcon icon={faCircleCheck} /> Verified Buyer
                          </span>
                        )}
                      </div>
                      <span className={styles.reviewDate}>
                        {new Date(review.created_at).toLocaleDateString('en-PK', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>

                  <div className={styles.reviewStars}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span
                        key={s}
                        className={s <= review.rating ? styles.reviewStarFilled : styles.reviewStarEmpty}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                <p className={styles.reviewComment}>{review.comment}</p>

                {/* Review photos */}
                {Array.isArray(review.images) && review.images.length > 0 && (
                  <div className={styles.reviewPhotosRow}>
                    {review.images.map((url, i) => (
                      <a key={i} href={url} target="_blank" rel="noopener noreferrer" className={styles.reviewPhotoLink}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={url} alt={`Review photo ${i + 1}`} className={styles.reviewPhoto} loading="lazy" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {reviews.length > visibleCount && (
              <button
                type="button"
                className={styles.seeMoreBtn}
                onClick={() => setVisibleCount((prev) => prev + 6)}
              >
                Load More Reviews ({reviews.length - visibleCount} remaining)
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
