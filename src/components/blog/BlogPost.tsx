"use client";

import { Link } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "framer-motion";
import {
    Clock,
    Calendar,
    ArrowLeft,
    ArrowUpRight,
    Tag,
    Quote,
    Lightbulb,
    Share2,
    ChevronRight,
} from "lucide-react";
import type { BlogPost, BlogBlock } from "@/data/blog";
import { getRelatedPosts } from "@/data/blog";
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
 * Block — renders a single content block of a blog post.
 * -------------------------------------------------------------- */
function Block({ block, index }: { block: BlogBlock; index: number }) {
    const delay = Math.min(index * 0.04, 0.3);
    switch (block.type) {
        case "heading":
            return (
                <motion.h2
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewportOnce}
                    transition={{ ...easeOut, delay }}
                    className="mt-10 font-display text-2xl font-bold leading-tight text-foreground"
                >
                    {block.text}
                </motion.h2>
            );
        case "paragraph":
            return (
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewportOnce}
                    transition={{ ...easeOut, delay }}
                    className="mt-5 text-base leading-relaxed text-foreground/80"
                >
                    {block.text}
                </motion.p>
            );
        case "quote":
            return (
                <motion.blockquote
                    variants={fadeBlur}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewportOnce}
                    transition={{ ...easeOut, delay }}
                    className="my-8 flex gap-4 rounded-r-xl border-l-4 border-accent bg-accent/5 p-6"
                >
                    <Quote className="h-8 w-8 shrink-0 text-accent/60" />
                    <div>
                        <p className="font-display text-lg font-medium italic leading-relaxed text-foreground">
                            {block.text}
                        </p>
                        {block.cite && (
                            <cite className="mt-3 block text-sm not-italic text-muted-foreground">
                                — {block.cite}
                            </cite>
                        )}
                    </div>
                </motion.blockquote>
            );
        case "list":
            return (
                <motion.ul
                    variants={staggerFast}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewportOnce}
                    transition={{ delayChildren: delay }}
                    className="mt-5 space-y-2.5"
                >
                    {block.items.map((it, i) => (
                        <motion.li
                            key={i}
                            variants={itemUp}
                            className="flex items-start gap-3 text-base leading-relaxed text-foreground/80"
                        >
                            <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-accent" />
                            <span>{it}</span>
                        </motion.li>
                    ))}
                </motion.ul>
            );
        case "tip":
            return (
                <motion.div
                    variants={fadeScale}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewportOnce}
                    transition={{ ...springBouncy, delay }}
                    className="my-8 flex gap-4 rounded-2xl border border-accent/30 bg-accent/10 p-5"
                >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                        <Lightbulb className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-accent">
                            Pro Tip
                        </p>
                        <p className="text-sm leading-relaxed text-foreground/85">
                            {block.text}
                        </p>
                    </div>
                </motion.div>
            );
        default:
            return null;
    }
}

/* ----------------------------------------------------------------
 * BlogPost — full single-post layout with reading progress bar.
 * -------------------------------------------------------------- */
export function BlogPost({ post }: { post: BlogPost }) {
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        restDelta: 0.001,
    });
    const related = getRelatedPosts(post.slug, 3);

    return (
        <main className="min-h-screen bg-classic pb-20">
            {/* Reading progress bar */}
            <motion.div
                style={{ scaleX: progress }}
                className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-accent via-gold to-teal"
            />

            {/* ===== Hero ===== */}
            <section className="relative overflow-hidden">
                <div className="relative h-[52vh] min-h-[360px] w-full overflow-hidden">
                    <motion.img
                        src={post.cover}
                        alt={post.title}
                        className="h-full w-full object-cover"
                        initial={{ scale: 1.15 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/20" />
                </div>

                <div className="absolute inset-0 flex items-end">
                    <div className="mx-auto w-full max-w-3xl px-4 pb-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={easeOut}
                        >
                            <Link
                                to="/blog"
                                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
                            </Link>
                        </motion.div>

                        <motion.span
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...easeOut, delay: 0.1 }}
                            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow"
                        >
                            <Tag className="h-3 w-3" /> {post.category}
                        </motion.span>

                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...easeOut, delay: 0.15 }}
                            className="mt-4 font-display text-3xl font-extrabold leading-tight text-white md:text-5xl"
                        >
                            {post.title}
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...easeOut, delay: 0.25 }}
                            className="mt-5 flex flex-wrap items-center gap-4 text-sm text-white/80"
                        >
                            <span className="font-semibold text-gold">
                                {post.author}
                            </span>
                            <span className="text-white/40">·</span>
                            <span className="inline-flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5" /> {post.date}
                            </span>
                            <span className="text-white/40">·</span>
                            <span className="inline-flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5" /> {post.readTime}
                            </span>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ===== Article body ===== */}
            <article className="mx-auto max-w-3xl px-4 pt-12">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={easeOut}
                    className="mb-2 border-l-4 border-accent pl-4 font-display text-xl font-medium leading-relaxed text-foreground"
                >
                    {post.excerpt}
                </motion.p>

                <div className="mt-8">
                    {post.content.map((block, i) => (
                        <Block key={i} block={block} index={i} />
                    ))}
                </div>

                {/* Tags */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={easeOut}
                    className="mt-12 flex flex-wrap items-center gap-2 border-t border-border pt-8"
                >
                    <span className="text-sm font-semibold text-muted-foreground">
                        Tags:
                    </span>
                    {post.tags.map((t) => (
                        <span
                            key={t}
                            className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-foreground/70"
                        >
                            #{t}
                        </span>
                    ))}
                </motion.div>

                {/* Author + share */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={easeOut}
                    className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-white p-6 sm:flex-row sm:items-center"
                >
                    <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy font-display text-xl font-bold text-gold">
                            {post.author.charAt(0)}
                        </div>
                        <div>
                            <p className="font-display text-base font-bold text-foreground">
                                {post.author}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                {post.authorRole}
                            </p>
                        </div>
                    </div>
                    <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={hoverPress}
                        transition={easeSnappy}
                        onClick={() => {
                            if (typeof navigator !== "undefined" && navigator.share) {
                                navigator.share({ title: post.title, url: window.location.href });
                            } else if (typeof navigator !== "undefined") {
                                navigator.clipboard?.writeText(window.location.href);
                            }
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow"
                    >
                        <Share2 className="h-4 w-4" /> Share
                    </motion.button>
                </motion.div>
            </article>

            {/* ===== Related posts ===== */}
            {related.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 pt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={viewportOnce}
                        transition={easeOut}
                        className="mb-8 flex items-center gap-3"
                    >
                        <h2 className="font-display text-2xl font-extrabold text-foreground">
                            Keep reading
                        </h2>
                        <motion.div
                            className="gold-rule h-px flex-1"
                            variants={widthGrowSmall}
                            initial="hidden"
                            whileInView="show"
                            viewport={viewportOnce}
                            transition={springBouncy}
                        />
                    </motion.div>
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={viewportOnce}
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {related.map((p, i) => (
                            <BlogCard key={p.slug} post={p} index={i} />
                        ))}
                    </motion.div>
                </section>
            )}

            {/* ===== CTA ===== */}
            <section className="mx-auto max-w-7xl px-4 pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={easeOut}
                    className="relative overflow-hidden rounded-3xl bg-aurora px-8 py-12 text-center text-white"
                >
                    <h2 className="font-display text-2xl font-extrabold md:text-3xl">
                        Ready to write your own story?
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-white/70">
                        Browse our curated tour packages and turn these travel
                        tales into your next adventure.
                    </p>
                    <motion.div
                        whileHover={{ x: 6 }}
                        whileTap={hoverPress}
                        transition={easeSnappy}
                        className="mt-6 inline-flex"
                    >
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-white shadow-lg"
                        >
                            Explore Tours <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </motion.div>
                </motion.div>
            </section>
        </main>
    );
}
