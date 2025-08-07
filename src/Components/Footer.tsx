import logo from "../Assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-white text-black px-6 py-12 border-t border-gray-200 text-center">

      <div className="max-w-8xl mx-auto flex  md:flex-row justify-between items-start mb-12">
      
        <div className="text-left mb-8 md:mb-0">
          <p className="text-xs text-gray-500 font-semibold uppercase mb-2">Connect with us</p>
          <ul>
            {['Facebook', 'Instagram', 'Twitter', 'LinkedIn', 'YouTube'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm font-semibold hover:underline block mb-1">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

     
        <div className="flex flex-col items-center mb-8 md:mb-0">
          <img src={logo} className="w-50"/>
        </div>

        <div className="text-right">
          <p className="text-xs text-gray-500 font-semibold uppercase mb-2">The Nitty Gritties</p>
          <ul>
            {['Good Things FAQs', 'Good Food FAQs', 'Good Places', 'Pathways', 'Careers'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm font-semibold hover:underline block mb-1">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

     
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6 text-xs text-gray-500 mb-8">
        <span>© TWO GOOD CO. 2023</span>
        <a href="#" className="hover:underline">Terms of Use</a>
        <a href="#" className="hover:underline">Privacy Policy</a>
      </div>

    
      <p className="max-w-4xl mx-auto text-sm leading-relaxed text-gray-700">
        We are proud and privileged to have our home on this land, and to be able to continue the long tradition of
        community coming together around food, begun thousands of years ago by First Nations peoples. As we stand
        together on this unceded land, we acknowledge our First Nations people, are the original custodians of this
        land, and we recognise their deep connection to land, water, sky and community which continues today. We pay
        our deep respects to community elders, past, present and emerging, for they hold the memories, the traditions,
        the culture and hopes of Aboriginal and Torres Strait Islander peoples. Always was, always will be Aboriginal
        land.
      </p>
    </footer>
  );
};

export default Footer;
