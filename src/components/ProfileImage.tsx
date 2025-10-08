import Image from "next/image";

interface ProfileImageProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

export function ProfileImage({
  src,
  alt,
  size = 128,
  className = "",
}: ProfileImageProps) {
  return (
    <div
      className={`rounded-full overflow-hidden border-4 border-primary/20 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="w-full h-full object-cover"
        priority
      />
    </div>
  );
}
