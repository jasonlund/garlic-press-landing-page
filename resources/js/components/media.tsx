export interface MediaAsset {
    /** Still image. Always required — it is the poster frame and the fallback. */
    image: string;
    /** Optional b-roll. When present the slot autoplays this instead of the still. */
    video?: string;
    /** Optional second encode for broader support; served before the primary. */
    videoWebm?: string;
    alt: string;
}

interface MediaProps {
    asset: MediaAsset;
    /** Styling for the rendered element — aspect, object-fit, radius, outline. */
    className?: string;
    /**
     * Decorative slots pass an empty alt on the still and hide the video from AT.
     * Set when adjacent visible text already names the subject.
     */
    decorative?: boolean;
}

/**
 * Renders a still or, when b-roll exists for the slot, a silent looping video
 * with the still as its poster frame. Every iteration uses this so swapping a
 * photo for footage is a change in `content/press.ts` alone.
 */
export function Media({ asset, className, decorative = false }: MediaProps) {
    if (!asset.video) {
        return <img src={asset.image} alt={decorative ? '' : asset.alt} className={className} />;
    }

    return (
        <video
            className={className}
            poster={asset.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={decorative ? undefined : asset.alt}
            aria-hidden={decorative || undefined}
        >
            {asset.videoWebm ? <source src={asset.videoWebm} type="video/webm" /> : null}
            <source src={asset.video} type="video/mp4" />
        </video>
    );
}
