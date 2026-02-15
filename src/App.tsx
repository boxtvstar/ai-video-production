import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Portfolio } from "./components/Portfolio";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="bg-background-dark text-slate-100 font-display selection:bg-primary/30 min-h-screen">
      <Navbar />
      <Hero />
      <Portfolio />
      <Services />
      <About />
      <Footer />
    </div>
  );
}

export default App;
