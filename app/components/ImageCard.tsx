import Image from "next/image";
import { PicsumImageType } from "./types";

export default function ImageCard({
  image,
  onClick,
}: {
  image: PicsumImageType;
  onClick: () => void;
}) {
  // Use the 600x400 version for performance (picsum supports size routes)
  const src = `https://picsum.photos/id/${image.id}/600/400`;

  return (
    <div
      className="rounded-lg overflow-hidden shadow-sm bg-white cursor-pointer"
      onClick={onClick}
    >
      <div className="relative w-full h-48">
        <Image
          src={src}
          alt={image.author}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="p-2 text-sm text-gray-600">{image.author}</div>
    </div>
  );
}
