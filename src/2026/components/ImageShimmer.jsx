export const ImageShimmer = ({ loaded, tone = 'dark' }) => {
  const gradient =
    tone === 'light'
      ? 'bg-[linear-gradient(110deg,#ffffff_30%,#e4e4e4_50%,#ffffff_70%)]'
      : 'bg-[linear-gradient(110deg,#0b0b0b_8%,#303030_18%,#0b0b0b_33%)]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-[length:220%_100%] transition-opacity duration-300 motion-reduce:animate-none ${gradient} ${
        loaded ? 'opacity-0' : 'animate-image-shimmer opacity-100'
      }`}
    />
  );
};
