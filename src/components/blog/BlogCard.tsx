"use client";

import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Clock, ArrowUpRight, Tag } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import {
    fadeUp,
    fadeScale,
    hoverLift,
    hoverPress,
    easeOut,
    easeSnappy,
    springBouncy,
    viewportOnce,
} from "@/lib/motion";

/* ----------------------------------------------------------------
 * BlogCard — animated card used in the blog list & related grid.
 * -------------------------------------------------------------- */
export function BlogCard({ post, index = 0 }: { post: BlogPost; index?: number }) {
    return (
        <motion.article
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={{ ...easeOut, delay: Math.min(index * 0.08, 0.4) }}
            whileHover={hoverLift}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm"
        >
            <Link to="/blog/$slug" params={{ slug: post.slug }} className="block">
                {/* Cover */}
                <div className="gold-sweep relative aspect-[16/10] overflow-hidden">
                    <motion.img
                        src={post.cover}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                        initial={{ scale: 1.08 }}
                        whileInView={{ scale: 1 }}
                        viewport={viewportOnce}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ scale: 1.12 }}
                    />
                    {/* Category chip */}
                    <motion.span
                        variants={fadeScale}
                        initial="hidden"
                        whileInView="show"
                        viewport={viewportOnce}
                        transition={{ ...springBouncy, delay: 0.1 }}
                        className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-accent/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-md"
                    >
                        <Tag className="h-3 w-3" />
                        {post.category}
                    </motion.span>
                    {post.featured && (
                        <span className="absolute right-3 top-3 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-gold shadow-md">
                            ★ Featured
                        </span>
                    )}
                    {/* gradient veil */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="font-medium text-accent">{post.author}</span>
                        <span className="h-1 w-1 rounded-full bg-border" />
                        <span>{post.date}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
                        {post.title}
                    </h3>

                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" /> {post.readTime}
                        </span>
                        <motion.span
                            whileHover={{ x: 4, y: -4 }}
                            whileTap={hoverPress}
                            transition={easeSnappy}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-accent"
                        >
                            Read <ArrowUpRight className="h-4 w-4" />
                        </motion.span>
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}
