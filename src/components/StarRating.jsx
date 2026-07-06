export default function StarRating({ rating, size = 'md', interactive = false, onRate }) {
  const sizes = { sm: 12, md: 16, lg: 20 };
  const px = sizes[size] || sizes.md;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.floor(rating);
        const partial = !filled && star === Math.ceil(rating) && rating % 1 !== 0;
        const percent = partial ? Math.round((rating % 1) * 100) : 0;

        return (
          <svg
            key={star}
            width={px}
            height={px}
            viewBox="0 0 24 24"
            style={{ cursor: interactive ? 'pointer' : 'default', flexShrink: 0 }}
            onClick={() => interactive && onRate && onRate(star)}
          >
            <defs>
              {partial && (
                <linearGradient id={`grad-${star}-${rating}`} x1="0" x2="1" y1="0" y2="0">
                  <stop offset={`${percent}%`} stopColor="#f59e0b" />
                  <stop offset={`${percent}%`} stopColor="#374151" />
                </linearGradient>
              )}
            </defs>
            <polygon
              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              fill={
                filled
                  ? '#f59e0b'
                  : partial
                  ? `url(#grad-${star}-${rating})`
                  : '#374151'
              }
              stroke={filled || partial ? '#f59e0b' : '#374151'}
              strokeWidth="1"
            />
          </svg>
        );
      })}
    </div>
  );
}
