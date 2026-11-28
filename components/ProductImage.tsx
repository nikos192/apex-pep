import Image from "next/image";

interface ProductImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

export function ProductImage({ src, alt, sizes, priority = false }: ProductImageProps) {
  if (!src) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-[#edf0f2] px-4 text-center text-sm text-slate-600">
        Product photo pending
      </div>
    );
  }

  return <Image src={src} alt={alt} sizes={sizes} priority={priority} fill className="object-cover" />;
}
