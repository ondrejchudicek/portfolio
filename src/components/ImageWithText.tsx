export default function ImageWithText({
  src,
  alt = 'Image Missing',
  title,
  onClick,
  tw,
}: {
  src: string;
  alt?: string;
  title: string;
  onClick: () => void;
  tw: string;
}) {
  return (
    <div
      onClick={onClick}
      className={`flex overflow-hidden justify-center items-center cursor-pointer ${tw}`}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover brightness-30"
        loading="lazy"
      />
      <div className="absolute">{title}</div>
    </div>
  );
}
