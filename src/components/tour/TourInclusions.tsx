import { Check, X, ShieldCheck, AlertCircle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import type { Tour } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";

/**
 * Included / Excluded — a two-tab comparison so travellers can see
 * exactly what's covered and what isn't, side by side.
 */
export function TourInclusions({ tour }: { tour: Tour }) {
    return (
        <section id="inclusions" className="relative bg-midnight py-16 text-white md:py-20">
            <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-teal/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="What's included"
                    title={<span className="text-white">Inclusions & exclusions</span>}
                    subtitle={
                        <span className="text-white/70">
                            Full transparency — here's exactly what your package covers, and what to budget for separately.
                        </span>
                    }
                />

                <div className="mt-10">
                    <Tabs defaultValue="included" className="w-full">
                        <TabsList className="grid w-full max-w-md grid-cols-2 rounded-full bg-white/5 p-1.5">
                            <TabsTrigger
                                value="included"
                                className="rounded-full px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-white/60 transition data-[state=active]:bg-emerald-500 data-[state=active]:text-white"
                            >
                                Included
                            </TabsTrigger>
                            <TabsTrigger
                                value="excluded"
                                className="rounded-full px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-white/60 transition data-[state=active]:bg-rose-500 data-[state=active]:text-white"
                            >
                                Not Included
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="included" className="mt-6">
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {tour.included.map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-start gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 backdrop-blur transition hover:border-emerald-500/40 hover:bg-emerald-500/10"
                                    >
                                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                                            <Check className="h-3.5 w-3.5" />
                                        </span>
                                        <span className="text-sm font-medium text-white/90">{item}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 flex items-center gap-2 rounded-xl border border-accent/20 bg-accent/5 p-4 text-sm text-white/80">
                                <ShieldCheck className="h-5 w-5 shrink-0 text-accent" />
                                All inclusions are guaranteed in writing on your booking voucher.
                            </div>
                        </TabsContent>

                        <TabsContent value="excluded" className="mt-6">
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {tour.excluded.map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-start gap-3 rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4 backdrop-blur transition hover:border-rose-500/40 hover:bg-rose-500/10"
                                    >
                                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500 text-white">
                                            <X className="h-3.5 w-3.5" />
                                        </span>
                                        <span className="text-sm font-medium text-white/90">{item}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-200/90">
                                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                                <span>
                                    Optional add-ons (flights, lunches, adventure activities, travel insurance) can be
                                    arranged by your travel expert at the best available rates.
                                </span>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </section>
    );
}
