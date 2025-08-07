import image1 from "../Assets/Rectangle 2.avif";
import image2 from "../Assets/Rectangle 3.avif";
import image3 from "../Assets/Rectangle 220.avif";
import { MdNavigateNext } from "react-icons/md";
import { GoDotFill } from "react-icons/go";


const categories = [
  {
    title: "NEW GOODIES",
    image: image2, 
    bgColor: "bg-green-200",
  },
  {
    title: "PANTRY",
    image:image1,
    bgColor: "bg-orange-100",
  },
  {
    title: "BATH",
    image: image3,
    bgColor: "bg-gray-100",
  },
];

const Cards: React.FC = () => {
  return (
    <section className="py-12 ">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-15">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="relative overflow-hidden group "
          >
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-full object-cover"
            />

            
            <button
              className={`absolute bottom-2/5 left-1/2 w-[80%] -translate-x-1/2 flex items-center cursor-pointer justify-center gap-4 px-6 py-4 rounded-full ${cat.bgColor} text-sm font-semibold hover:scale-105 transition-all`}
            >
            <span className="text-black"><GoDotFill /></span>
              <span className="text-black">SHOP</span>
              <span className="text-black font-bold">{cat.title}</span>
              <span className="text-black "><MdNavigateNext /></span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cards;
