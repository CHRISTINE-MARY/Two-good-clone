const Review: React.FC = () => {
  return (
    <section className="py-24 bg-white text-center px-4">
      <h2 className="text-3xl md:text-5xl font-bold max-w-5xl mx-auto leading-tight text-black">
        THANK YOU SO MUCH FOR THE BEAUTIFUL CATERING; IT MEANS A LOT WORKING WITH A COMPANY SUCH AS TWO GOOD CO.
      </h2>

      <div className="mt-20">
        <button className="bg-black text-white text-sm font-semibold px-6 py-3 rounded-full cursor-pointer hover:bg-gray-800 transition">
          SEND YOUR OWN MESSAGE
        </button>
      </div>

      
      <p className="text-sm text-gray-700 font-medium mt-4 mx-auto lg:w-[20%] md:w-[40%] w-[60%]">
        Sometimes it's the smallest actions that can make the biggest impact.
      </p>
    </section>
  );
};

export default Review;
