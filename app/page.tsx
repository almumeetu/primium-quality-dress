import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import ProductCategories from "@/components/sections/ProductCategories";
import CustomerReviews from "@/components/sections/CustomerReviews";
import FAQ from "@/components/sections/FAQ";
import SizeChart from "@/components/sections/SizeChart";
import StockCart from "@/components/sections/StockCart";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <ProductCategories />
      <CustomerReviews />
      <FAQ />
      <SizeChart />
      <StockCart />
      <Footer />
    </main>
  );
}
