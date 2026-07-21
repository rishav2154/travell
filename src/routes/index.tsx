import { createFileRoute } from "@tanstack/react-router";
import { TopBar, Brandbar, Nav } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { TrendingDestinations } from "@/components/site/TrendingDestinations";
import {
  DomesticPackages,
  DestinationPills,
  InternationalPackages,
  InternationalPills,
  RecommendedPackages,
  HolidayThemes,
  Testimonials,
} from "@/components/site/Packages";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Brandbar />
      <Nav />
      <Hero />
      <TrendingDestinations />
      <DomesticPackages />
      <DestinationPills />
      <InternationalPackages />
      <InternationalPills />
      <RecommendedPackages />
      <HolidayThemes />
      <Testimonials />
      <Footer />
    </div>
  );
}
