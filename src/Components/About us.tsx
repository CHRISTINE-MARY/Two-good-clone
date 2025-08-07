const AboutUs: React.FC = () => {
  return (
    <section className="py-16 ">
      <div className=" flex flex-col space-y-10 md:flex-row justify-between w-full items-center">
        
        <div className="md:w-1/2 ">
          <h2 className="text-3xl md:text-5xl font-bold md:items-start items-center text-center md:text-left text-black leading-tight w-full">
            WE BELIEVE IN PEOPLE, <br />
            UNTIL THEY BELIEVE IN <br />
            THEMSELVES AGAIN. 
          </h2>
        </div>

        
        
        <div className="text-sm text-gray-800 font-medium  space-y-6 lg:w-[40%] w-[90%] lg:px-35 md:px-20 md:ml-10 md:items-end items-center flex flex-col">
          <p className="">
            Everything we do is designed to rebuild self worth and independence,
            in order to break free from the cycle of disadvantage.
          </p>
          <p>
            With every purchase you make with us, you're helping to change the
            course of someone's life; you're walking alongside vulnerable women
            as they find their way home again.
          </p>
          <a href="#" className="text-xs underline text-gray-700 tracking-wide font-light hover:text-black">
            SHOP TO SUPPORT
          </a>
        </div>
      </div>
   
    </section>
  );
};

export default AboutUs;
