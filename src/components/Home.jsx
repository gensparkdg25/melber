import Hero from "./Hero";
import Works from "./Works"; 
import About from "./About";
import Services from "./Services"; 

export default function Home() {
  return (
    <>
   
       <div className="min-h-screen ">
        <section >
          <Hero />
        </section>

        <section >
          <Works />
        </section>

        <section>
          <About />
        </section>

        <section>
          <Services />
        </section>

       

      
        



      </div>
    
    </>
  );
}
