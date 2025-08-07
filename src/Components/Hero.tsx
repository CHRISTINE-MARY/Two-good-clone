import dj from "../Assets/Screenshot 2025-08-01 103650.png"

const Hero: React.FC = () => {
  return (
    <section className="bg-white text-black">
      
      <div className="pt-8">
        <h1 className="text-[15vw] leading-none font-extrabold tracking-tight">
          CHANGE <br /> <span className="whitespace-nowrap">THE COURSE.</span>
        </h1>
      </div>

      
      <div className="mt-6">
        <img
          src={dj}
          alt="DJ Controller"
          className="w-full object-cover h-[50% ]"
        />
      </div>
    </section>
  );
};

export default Hero;
