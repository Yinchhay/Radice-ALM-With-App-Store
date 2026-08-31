"use client";
import React, { useEffect, useState } from "react";
import Image, { ImageProps } from "next/image";
import { normalizeImageSrc, shouldBypassNextImageOptimizer } from "@/lib/image";

interface ImageWithFallbackProps extends ImageProps {
    src: string;
    fallbackSrc?: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = (props) => {
    const {
        src,
        fallbackSrc = "/placeholders/placeholder.png",
        unoptimized,
        ...rest
    } = props;
    const normalizedFallbackSrc = normalizeImageSrc(fallbackSrc);
    const [imgSrc, setImgSrc] = useState<string>(
        normalizeImageSrc(src, normalizedFallbackSrc),
    );

    useEffect(() => {
        setImgSrc(normalizeImageSrc(src, normalizedFallbackSrc));
    }, [normalizedFallbackSrc, src]);

    return (
        <Image
            {...rest}
            src={imgSrc}
            unoptimized={unoptimized ?? shouldBypassNextImageOptimizer(imgSrc)}
            onError={() => {
                setImgSrc(normalizedFallbackSrc);
            }}
        />
    );
};

export default ImageWithFallback;
