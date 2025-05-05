import Hero from "../Components/Hero/Hero";
import Navbar from "../Components/NavBar/Navbar";

const MainLayOut = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <header className="">
        <nav>
          <Navbar></Navbar>
        </nav>
        <section>
          <Hero></Hero>
        </section>
      </header>
      <main>

      </main>
      <footer>
        
      </footer>
    </div>
  );
};

export default MainLayOut;
