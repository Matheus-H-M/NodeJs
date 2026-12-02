import Image from 'next/image'

type OptimizedImagesProps = {
    src: String
    alt: String
    width: Number
    height: Number
    className?: string
}

export default function OptimizedImages({
    src,
    alt,
    width,
    height,
    className,
}: OptimizedImagesProps) {
    return (
        <Image
         src={src}
         alt={alt}
         width={width}
         height={height}
         className={className}
         sizes="(max-width: 768px) 100vw, 50vw"
         style={{
            maxWidth: '100%',
            height: 'auto',
         }}
    )
}