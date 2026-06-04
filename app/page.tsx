import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NutriPlan from "@/components/NutriPlan";
import BadHabits from "@/components/BadHabits";
import Productivity from "@/components/Productivity";
import Recipes from "@/components/Recipes";
import Supplements from "@/components/Supplements";
import Drinks from "@/components/Drinks";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface-light dark:bg-surface-dark transition-colors duration-300">
      <Navbar />
      <Hero />
      <NutriPlan />
      <BadHabits />
      <Productivity />
      <Recipes />
      <Supplements />
      <Drinks />
      <About />
      <Footer />
    </main>
  );
}