import * as React from "react";
import { Camera, Video, Box, Plane, Images } from "lucide-react";
import type { Tour, GalleryItem } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";
import { Lightbox } from "@/components/tour/Lightbox";

const TYPE_META: Record<GalleryItem["type"], { icon: React.ReactNode; label: string; cls: string }> = {
    photo: { icon: <Camera className="h-3.5 w-3.5" />, label: "Photo", cls: "bg-white/90 text-primary" },
    video: { icon: <Video className="h-3.5 w-3.5" />, label: "Video", cls: "bg-rose-500 text-white" },
    "360": { icon: <Box className="h-3.5 w-3.5" />, label: "360°", cls: "bg-indigo-500 text-white" },
    drone: { icon: <Plane className="h-3.5 w-3.5" />, label: "Drone", cls: "bg-teal text-white" },
};

/**
 * Gallery — a masonry-style grid of photos / videos / 360° / drone shots
 * with a reusable Lightbox. The first item spans two rows when `span` is set.
 */
export function TourGallery({ tour }: { tour: Tour }) {
    const [open, setOpen] = React.useState(false);
    const [index, setIndex] = React.useState(0);

    const items = tour.galleryItems;

    const openAt = (i: number) => {
        setIndex(i);
        setOpen(true);
    };

    return (
        <section id="gallery" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="Gallery"
                    title="See it before you go"
                    subtitle="Photos, drone shots and 360° views from real travellers and our local experts."
                    action={
                        <button
                            onClick={() => openAt(0)}
                            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-2 text-xs font-bold uppercase tracking-wide text-accent transition hover:bg-accent hover:text-accent-foreground"
                        >
                            <Images className="h-3.5 w-3.5" />
                            View all {items.length}
                        </button>
                    }
                />

                <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
                    {items.map((item, i) => {
                        const meta = TYPE_META[item.type];
                        return (
                            <button
                                key={i}
                                onClick={() => openAt(i)}
                                className={[
                                    "group gold-sweep relative overflow-hidden rounded-2xl",
                                    item.span ? "row-span-2" : "",
                                ].join(" ")}
                            >
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/50 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />
                                <span
                                    className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-card ${meta.cls}`}
                                >
                                    {meta.icon}
                                    {meta.label}
                                </span>
                                <div className="absolute bottom-3 left-3 right-3 translate-y-2 text-left text-xs font-medium text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                                    {item.alt}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            <Lightbox
                images={items.map((it) => ({ src: it.src, alt: it.alt }))}
                index={index}
                open={open}
                onOpenChange={setOpen}
            />
        </section>
    );
}
