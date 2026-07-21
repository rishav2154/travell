import { HelpCircle, MessageCircleQuestion } from "lucide-react";
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "@/components/ui/accordion";
import type { Tour } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";
import { useSiteModals } from "@/components/site/SiteModals";

/**
 * FAQ — an accordion of frequently asked questions, with a side panel
 * inviting travellers to ask their own question via the enquiry modal.
 */
export function TourFAQ({ tour }: { tour: Tour }) {
    const { openEnquiry } = useSiteModals();
    const target = {
        title: tour.title,
        places: tour.location,
        nights: tour.duration,
        price: tour.priceFrom,
    };

    return (
        <section id="faq" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="FAQ"
                    title="Good questions, clear answers"
                    subtitle="The things travellers ask us most about this tour — answered honestly."
                />

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
                    {/* Accordion */}
                    <div className="border-gold-hover overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                        <Accordion type="single" collapsible defaultValue="faq-0" className="px-2">
                            {tour.faqs.map((f, i) => (
                                <AccordionItem
                                    key={i}
                                    value={`faq-${i}`}
                                    className="border-b border-border px-4 last:border-0"
                                >
                                    <AccordionTrigger className="hover:no-underline">
                                        <span className="flex items-center gap-3 pr-4 text-left">
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                                                <HelpCircle className="h-4 w-4" />
                                            </span>
                                            <span className="font-display text-base font-bold text-foreground">
                                                {f.q}
                                            </span>
                                        </span>
                                    </AccordionTrigger>
                                    <AccordionContent className="pl-14 pr-2 text-sm leading-relaxed text-muted-foreground">
                                        {f.a}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>

                    {/* Ask your own */}
                    <div className="lg:sticky lg:top-6 lg:self-start">
                        <div className="overflow-hidden rounded-2xl border border-border bg-midnight p-6 text-white shadow-card">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/25">
                                <MessageCircleQuestion className="h-6 w-6" />
                            </div>
                            <h3 className="mt-4 font-display text-xl font-bold">Still have questions?</h3>
                            <p className="mt-2 text-sm leading-relaxed text-white/70">
                                Our travel experts know this route inside out. Ask anything — packing
                                lists, weather, dietary needs, accessibility — and we'll get back to you
                                within a few hours.
                            </p>
                            <button
                                onClick={() => openEnquiry(target)}
                                className="mt-5 w-full rounded-xl bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-accent-foreground shadow-card transition hover:scale-[1.02] hover:brightness-110"
                            >
                                Ask a question
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
