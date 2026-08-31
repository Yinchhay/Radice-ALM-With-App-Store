const DEFAULT_IMAGE_FALLBACK = "/placeholders/placeholder.png";

export function normalizeImageSrc(
    src: string | null | undefined,
    fallbackSrc: string = DEFAULT_IMAGE_FALLBACK,
): string {
    const trimmedSrc = src?.trim();

    if (!trimmedSrc) {
        return fallbackSrc;
    }

    if (
        trimmedSrc.startsWith("http://") ||
        trimmedSrc.startsWith("https://") ||
        trimmedSrc.startsWith("blob:") ||
        trimmedSrc.startsWith("data:") ||
        trimmedSrc.startsWith("/")
    ) {
        return trimmedSrc;
    }

    if (trimmedSrc.startsWith("uploads/")) {
        return `/${trimmedSrc}`;
    }

    return fallbackSrc;
}

export function shouldBypassNextImageOptimizer(src: string): boolean {
    return (
        src.startsWith("/api/") ||
        src.startsWith("/uploads/") ||
        src.startsWith("blob:") ||
        src.startsWith("data:")
    );
}
