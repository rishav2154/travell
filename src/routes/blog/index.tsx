import { createFileRoute } from "@tanstack/react-router";
import { TopBar, Brandbar, Nav } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BlogList } from "@/components/blog/BlogList";

export const Route = createFileRoute("/blog/")({
    head: () => ({
        title: "Travel Journal — Stories & Guides | Travel Tech Hub",
        meta: [
            {
                name: "description",
                content:
                    "Destination deep-dives, packing wisdom, and field notes from our travel curators. Read the Travel Tech Hub journal for stories that help you travel better.",
            },
            { name: "og:title", content: "Travel Journal — Travel Tech Hub" },
            {
                name: "og:description",
                content:
                    "Stories and guides from our travel curators to help you travel better.",
            },
            { name: "og:type", content: "website" },
        ],
    }),
    component: BlogIndexPage,
});

function BlogIndexPage() {
    return (
        <div className="min-h-screen bg-classic">
            <TopBar />
            <Brandbar />
            <Nav />
            <BlogList />
            <Footer />
        </div>
    );
}
