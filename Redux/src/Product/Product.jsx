import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/slice";
import { useEffect } from "react";
import { fetchProduct } from "../redux/Productslice";

// Products.jsx
const products = [
  {
    id: 1,
    name: "Laptop",
    price: "₹55,000",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    name: "Smartphone",
    price: "₹25,000",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Headphones",
    price: "₹3,000",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Smart Watch",
    price: "₹8,000",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop"
  }
];

export default function Products() {
    const dispatch=useDispatch();
    useEffect(()=>{
      dispatch(fetchProduct())
    },[]);

    const selector = useSelector((state)=>state.products.items)
    console.log(selector);
    
  return (
    <div className="bg-gray-100 min-h-screen py-10 px-6">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Electronic Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-48 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">
                {item.name}
              </h3>
              <p className="text-cyan-600 font-bold mt-2">
                {item.price}
              </p>

              <button className="mt-4 w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-cyan-500 transition" onClick={()=>{dispatch(addItem(1))}}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {selector.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
          >
            <img
              key={item.id}
              src={item.thumbnail}
              alt={item.title}
              className="h-48 w-full object-center object-contain"
            />

            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>
              <p className="text-cyan-600 font-bold mt-2">
                {item.price}
              </p>

              <button className="mt-4 w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-cyan-500 transition" onClick={()=>{dispatch(addItem(1))}}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}