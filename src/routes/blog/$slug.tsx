import { createFileRoute, notFound } from "@tanstack/react-router";
import { TopBar, Brandbar, Nav } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BlogPost } from "@/components/blog/BlogPost";
import { getPostBySlug } from "@/data/blog";

export const Route = createFileRoute("/blog/$slug")({
    loader: async ({ params }) => {
        const post = getPostBySlug(params.slug);
        if (!post) {
            throw notFound();
        }
        return { post };
    },
    head: ({ loaderData }) => {
        const post = loaderData?.post;
        const title = post ? `${post.title} | Travel Tech Hub Journal` : "Travel Journal";
        const description = post
            ? `${post.excerpt.slice(0, 150)}…`
            : "Stories and guides from our travel curators.";
        return {
            title,
            meta: [
                { name: "description", content: description },
                { name: "og:title", content: title },
                { name: "og:description", content: description },
                { name: "og:type", content: "article" },
            ],
        };
    },
    component: BlogPostPage,
    notFoundComponent: () => (
        <div className="mx-auto max-w-2xl px-4 py-32 text-center">
            <h1 className="font-display text-3xl font-extrabold text-foreground">
                Story not found
            </h1>
            <p className="mt-3 text-muted-foreground">
                The article you're looking for may have moved or never existed.
            </p>
            <a
                href="/blog"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white"
            >
                Back to Journal
            </a>
        </div>
    ),
});

function BlogPostPage() {
    const { post } = Route.useLoaderData();
    return (
        <div className="min-h-screen bg-classic">
            <TopBar />
            <Brandbar />
            <Nav />
            <BlogPost post={post} />
            <Footer />
        </div>
    );
}
