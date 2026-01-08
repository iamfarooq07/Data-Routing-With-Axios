import axios from "axios";
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { Link } from "react-router";

function AxiosData() {
  const url = "http://localhost:3000/products";
  const [data, setData] = useState([]);

  const getData = () => {
    axios.get(url).then((res) => {
      setData(res.data);
    });
  };
  console.log(data);

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <Link to={"/"}>
        <LogOut className="w-6 h-6 text-red-500 m-10" />
      </Link>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {data.map((value) => (
          <div
            key={value.id}
            className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transform transition duration-300"
          >
            <img
              src={value.image}
              alt={value.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{value.title}</h2>
              <p className="text-gray-600 text-sm mb-2">{value.description}</p>
              <h3 className="text-lg font-semibold mb-1">
                Price: ${value.price}
              </h3>
              <p className="text-gray-500 mb-2">Category: {value.category}</p>
              <p className="text-yellow-500 font-bold">
                Rating: {value.rating} ⭐
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AxiosData;
