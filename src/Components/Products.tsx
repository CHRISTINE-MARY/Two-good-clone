


interface Product {
  title: string;
  price: string;
  image: string;
}

const products: Product[] = [
  {
    title: "THE LOVE + CARE PACK",
    price: "$50",
    image: "https://cdn.sanity.io/images/w8f1ak3c/production/d6a2a4be8e3063d64648773f57f5f447609a93ab-5000x5000.png/Love-Care-Pack-Expanded-Two-Good-Co.png?w=1024&h=1024&auto=format",
  },
  {
    title: "TWO GOOD TOTE BAG",
    price: "$40",
    image: "https://cdn.sanity.io/images/w8f1ak3c/production/7a2007de38624a0b2935416bf51a4584889aa232-5000x5000.png/Website%20Products%20(12).png?w=1024&h=1024&auto=format",
  },
  {
    title: "NOURISH & SOOTHE HAND LOTION",
    price: "$38",
    image: "https://cdn.sanity.io/images/w8f1ak3c/production/99866b12faf44f7490e6037dc197947334ce0a72-1408x1408.png/Nourish%20&%20Soothe%20Hand%20Lotion%20Two%20Good%20Co.png?w=1024&h=1024&auto=format",
  },
  {
    title: "COOKBOOK TWO",
    price: "$45",
    image: "https://cdn.sanity.io/images/w8f1ak3c/production/02240d01db2e8bdc5c630e9832ff7e0c7614f733-1876x1876.png/Cookbook-Two-Recipes-For-Resilience-Two-Good-Co.png?w=1024&h=1024&auto=format",
  },
];

const Products: React.FC = () => {
  return (
    <section className="mt-15">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-12">
        {products.map((item, index) => (
          <div key={index} className="text-center space-y-1">
            <img
              src={item.image}
              alt={item.title}
              className="mx-auto h-80 object-contain"
            />
            <div className="text-sm text-gray-500 font-light">{item.title}</div>
            <div className="text-sm text-gray-500 font-light">{item.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
