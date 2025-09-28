import Footer from "./components/Footer";
import Navbar from "./components/Navbar"
import Adds from "./pages/Adds";
import Blog from "./pages/Blog";
import Explore from "./pages/Explore";
import HeroSection from "./pages/HeroSection";
import PetGrid from "./pages/PetGrid";
import PetList from "./pages/PetList";


export default function Home() {
  return (
    <div >
      <Navbar />
      <HeroSection />
      <Explore />
      <PetList />
      <Adds />
      <PetGrid />
      <Blog />
      <Footer />
    </div>
  );
}
