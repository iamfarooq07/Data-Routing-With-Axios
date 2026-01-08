import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router";

function InputData() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = { title, description, price, category, rating };

    try {
      const response = await axios.post(
        "http://localhost:3000/products",
        product
      );
      console.log("Product saved:", response.data);

      setTitle("");
      setDescription("");
      setPrice("");
      setCategory("");
      setRating("");
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-300 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto w-[50%] p-4 bg-white shadow-md rounded-md flex flex-col gap-4"
      >
        <div className="text-end">
          <Link to={"/Data"} className="bg-green-800 px-4 py-2 rounded-md">
            Check Product
          </Link>
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Enter a Title"
          className="border p-2 rounded"
          required
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter a Description"
          className="border p-2 rounded w-full h-32 resize-none"
          required
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          type="number"
          placeholder="Enter a Price"
          className="border p-2 rounded"
          required
        />
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          type="text"
          placeholder="Enter a Category"
          className="border p-2 rounded"
          required
        />
        <input
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          type="number"
          placeholder="Enter a Rating"
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default InputData;
