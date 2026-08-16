import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Experience from "./components/Experience";
import Gallery from "./components/Gallery";
import Events from "./components/Events";
import Reviews from "./components/Reviews";
import Reservation from "./components/Reservation";
import Location from "./components/Location";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

function App() {
  return (
    <div className="bg-ink">
      <Navbar />
      <main className="pb-16 md:pb-0">
        <Hero />
        <About />
        <Menu />
        <Experience />
        <Gallery />
        <Events />
        <Reviews />
        <Reservation />
        <Location />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
