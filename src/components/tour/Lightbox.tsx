import * as React from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type LightboxItem = { src: string; alt: string };

export function Lightbox({
    images,
    index,
    open,
    onOpenChange,
}: {
    images: LightboxItem[];
    index: number;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const [active, setActive] = React.useState(index);

    React.useEffect(() => {
        if (open) setActive(index);
    }, [open, index]);

    const go = (dir: number) => {
        setActive((prev) => (prev + dir + images.length) % images.length);
    };

    // Keyboard navigation
    React.useEffect(() => {
        if (!open) return;
        const handler = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, images.length]);

    if (!images.length) return null;
    const current = images[active] ?? images[0];

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-5xl border-0 bg-black/95 p-0 sm:rounded-2xl [&>button]:hidden">
                <div className="relative flex h-[80vh] w-full items-center justify-center overflow-hidden">
                    <img
                        src={current.src}
                        alt={current.alt}
                        className="max-h-full max-w-full object-contain"
                    />

                    {/* Close */}
                    <button
                        onClick={() => onOpenChange(false)}
                        aria-label="Close"
                        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                    >
                        <X className="h-5 w-5" />
                    </button>

                    {/* Prev / Next */}
                    {images.length > 1 && (
                        <>
                            <button
                                onClick={() => go(-1)}
                                aria-label="Previous"
                                className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-accent hover:text-accent-foreground"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>
                            <button
                                onClick={() => go(1)}
                                aria-label="Next"
                                className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-accent hover:text-accent-foreground"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </button>
                        </>
                    )}

                    {/* Counter */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">
                        {active + 1} / {images.length}
                    </div>

                    {/* Caption */}
                    <div className="absolute bottom-12 left-1/2 hidden -translate-x-1/2 text-center text-sm text-white/70 md:block">
                        {current.alt}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
