import Image from 'next/image';

interface ProductImageProps {
     product: string | number;
     width: number;
     height: number;
     className?: string;
     onClick?: () => void;
     alt?: string;
     title?: string;
}

export default function ProductImage({
     product,
     width,
     height,
     className = '',
     onClick,
     alt = "Product",
     title
}: ProductImageProps) {


     const imagePath = product
          ? `${process.env.NEXT_PUBLIC_IMAGE_PATH}/${product}`
          : '/images/no_image_found.jpg';

     return (
          <Image
               onClick={onClick}
               src={imagePath}
               alt={alt}
               title={title}
               width={width}
               height={height}
               className={className}
               priority={false}
               loading="lazy"
          />
     );
}