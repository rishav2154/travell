"use client";

import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Clock, Tag, Sparkles, Search } from "lucide-react";
import {
    BLOG_POSTS,
    BLOG_CATEGORIES,
    getFeaturedPosts,
    type BlogCategory,
} from "@/data/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import {
    staggerContainer,
    staggerFast,
    itemUp,
    fadeUp,
    fadeBlur,
    fadeScale,
    fadeLeft,
    fadeRight,
    widthGrowSmall,
    hoverLift,
    hoverPress,
    spring,
    springBouncy,
    easeOut,
    easeSnappy,
    viewportOnce,
} from "@/lib/motion";

/* ----------------------------------------------------------------
 * BlogList — full blog index page (featured hero + filter + grid).
 * -------------------------------------------------------------- */
export function BlogList() {
    const featured = getFeaturedPosts();
    const [activeCat, setActiveCat] = useState<BlogCategory | "All">("All");
    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        return BLOG_POSTS.filter((p) => {
            const catOk = activeCat === "All" || p.category === activeCat;
            const q = query.trim().toLowerCase();
            const qOk =
                !q ||
                p.title.toLowerCase().includes(q) ||
                p.excerpt.toLowerCase().includes(q) ||
                p.tags.some((t) => t.toLowerCase().includes(q));
            return catOk && qOk;
        });
    }, [activeCat, query]);

    const heroPost = featured[0] ?? BLOG_POSTS[0];

    return (
        <main className="min-h-screen bg-classic pb-20">
            {/* ===== Hero band ===== */}
            <section className="relative overflow-hidden bg-aurora text-white">
                <motion.div
                    className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
                    animate={{ y: [0, 24, 0], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-teal/20 blur-3xl"
                    animate={{ y: [0, -24, 0], opacity: [0.4, 0.7, 0.4] }}
                    transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
                    <motion.div
                        variants={staggerFast}
                        initial="hidden"
                        animate="show"
                        className="mx-auto max-w-3xl text-center"
                    >
                        <motion.span
                            variants={itemUp}
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur"
                        >
                            <Sparkles className="h-3.5 w-3.5" /> Travel Journal
                        </motion.span>
                        <motion.h1
                            variants={itemUp}
                            className="mt-6 font-display text-4xl font-extrabold leading-tight md:text-6xl"
                        >
                            Stories from the road
                        </motion.h1>
                        <motion.p
                            variants={itemUp}
                            className="mt-4 text-base text-white/70 md:text-lg"
                        >
                            Destination deep-dives, packing wisdom, and field notes from
                            our curators — written to help you travel better.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* ===== Featured hero post ===== */}
            <section className="mx-auto max-w-7xl px-4 pt-14">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={easeOut}
                    className="mb-6 flex items-center gap-3"
                >
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent">
                        <Sparkles className="h-3.5 w-3.5" /> Featured
                    </span>
                    <motion.div
                        className="gold-rule h-px flex-1"
                        variants={widthGrowSmall}
                        initial="hidden"
                        whileInView="show"
                        viewport={viewportOnce}
                        transition={springBouncy}
                    />
                </motion.div>

                <Link
                    to="/blog/$slug"
                    params={{ slug: heroPost.slug }}
                    className="group block"
                >
                    <motion.article
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={viewportOnce}
                        transition={easeOut}
                        whileHover={hoverLift}
                        className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-white shadow-lg md:grid-cols-2"
                    >
                        <div className="gold-sweep relative aspect-[16/10] overflow-hidden md:aspect-auto">
                            <motion.img
                                src={heroPost.cover}
                                alt={heroPost.title}
                                className="h-full w-full object-cover"
                                initial={{ scale: 1.1 }}
                                whileInView={{ scale: 1 }}
                                viewport={viewportOnce}
                                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{ scale: 1.08 }}
                            />
                            <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
                                <Tag className="h-3 w-3" /> {heroPost.category}
                            </span>
                        </div>
                        <div className="flex flex-col justify-center gap-4 p-8 md:p-10">
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                <span className="font-semibold text-accent">
                                    {heroPost.author}
                                </span>
                                <span className="h-1 w-1 rounded-full bg-border" />
                                <span>{heroPost.date}</span>
                                <span className="h-1 w-1 rounded-full bg-border" />
                                <span className="inline-flex items-center gap-1">
                                    <Clock className="h-3.5 w-3.5" /> {heroPost.readTime}
                                </span>
                            </div>
                            <h2 className="font-display text-2xl font-extrabold leading-tight text-foreground transition-colors group-hover:text-accent md:text-3xl">
                                {heroPost.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                                {heroPost.excerpt}
                            </p>
                            <motion.span
                                whileHover={{ x: 6 }}
                                whileTap={hoverPress}
                                transition={easeSnappy}
                                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white shadow"
                            >
                                Read the story <ArrowUpRight className="h-4 w-4" />
                            </motion.span>
                        </div>
                    </motion.article>
                </Link>
            </section>

            {/* ===== Filter bar ===== */}
            <section className="mx-auto max-w-7xl px-4 pt-14">
                <motion.div
                    variants={staggerFast}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewportOnce}
                    className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
                >
                    <motion.div
                        variants={itemUp}
                        className="flex flex-wrap gap-2"
                    >
                        {(["All", ...BLOG_CATEGORIES] as const).map((cat) => (
                            <motion.button
                                key={cat}
                                type="button"
                                onClick={() => setActiveCat(cat)}
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                transition={easeSnappy}
                                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCat === cat
                                        ? "border-accent bg-accent text-white shadow"
                                        : "border-border bg-white text-foreground hover:border-accent/60 hover:text-accent"
                                    }`}
                            >
                                {cat}
                            </motion.button>
                        ))}
                    </motion.div>

                    <motion.div variants={itemUp} className="relative md:w-72">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search stories…"
                            className="w-full rounded-full border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                        />
                    </motion.div>
                </motion.div>
            </section>

            {/* ===== Posts grid ===== */}
            <section className="mx-auto max-w-7xl px-4 pt-10">
                <AnimatePresence mode="wait">
                    {filtered.length > 0 ? (
                        <motion.div
                            key={`${activeCat}-${query}`}
                            variants={staggerContainer}
                            initial="hidden"
                            animate="show"
                            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {filtered.map((post, i) => (
                                <BlogCard key={post.slug} post={post} index={i} />
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                            transition={easeOut}
                            className="rounded-2xl border border-dashed border-border bg-white/60 p-16 text-center"
                        >
                            <p className="font-display text-lg font-bold text-foreground">
                                No stories found
                            </p>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Try a different category or search term.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>
        </main>
    );
}
