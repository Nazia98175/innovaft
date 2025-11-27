// components/ProfileCircle.tsx
export default function ProfileCircle({
  src,
  alt,
}: {
  src: string;
  alt?: string;
}) {
  return (
    <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-white shadow-md">
      <img
        src={src}
        alt={alt || "profile"}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
