export default function ResponsiveBackgroundImage({
  mobileSrc,
  desktopSrc,
  alt,
  className = "",
  mobileMedia = "(max-width: 767px)",
  width = 1600,
  height = 1067,
}) {
  return (
    <picture>
      <source media={mobileMedia} srcSet={mobileSrc} />
      <img
        src={desktopSrc}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
