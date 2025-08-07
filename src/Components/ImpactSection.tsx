import image1 from "../Assets/Christina-Maria-Jes-Lindsay-9143.avif";
import image2 from "../Assets/Patricia-Work-Work-Good-Stories-Two-Good-Co.avif";

const ImpactSection = () => {
  return (
    <section className="py-16 text-black">
      <div className="max-w-8xl flex flex-col md:flex-row md:items-start items-center md:text-left text-center justify-between">
      
        <div className="w-full md:w-1/4 space-y-6">
          <h2 className="text-2xl md:text-4xl font-bold">OUR IMPACT.</h2>
          <p>The thing is, we don't save anyone.</p>
          <p>
            What we do is provide a safe space for women to change the course
            of their own lives.
          </p>
          <p>
            After many years of living in crisis, abuse and complex trauma,
            restoring self-worth is foundational for independence. We believe
            that through experiences that promote love and respect, we can
            spark and nurture a sense of self-worth for those on the path of
            healing.
          </p>
          <a href="#" className="underline text-sm hover:text-gray-800">
            HERE'S HOW WE DO IT
          </a>
        </div>

        
        <div className="md:w-[50%] w-[100%] md:mr-3 flex flex-row gap-4 my-20 items-center justify-center ">
          <img
            src={image1}
            alt="Impact 1"
            className="w-1/2 object-cover "
          />
          <img
            src={image2}
            alt="Impact 2"
            className="w-1/2 object-cover "
          />
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
