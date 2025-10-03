// import axios from "axios";
// import { useEffect, useState } from "react";
// import { useParams } from "react-router";

import { useContext } from "react";
import { useLocation } from "react-router";
import { CartContext } from "../Provider/CartContext";


const PlantDetails = () => {
  const { cart, setCart } = useContext(CartContext);

  //   const { id } = useParams();
  // //   console.log(id);
  //   const [plant, setPlant] = useState({});
  //   useEffect(() => {
  //     // fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
  //     //   .then((res) => res.json())
  //     //   .then((data) => setPlant(data?.plants));

  //     // fetch data using Axios

  //     axios(`https://openapi.programming-hero.com/api/plant/${id}`).then((data) =>
  //       setPlant(data.data.plants)
  //     );
  //   }, [id]);

  const location = useLocation();
  // console.log(location);

  // const { data } = useLoaderData();

  //   console.log(data);
  const { name, description, category, price, image } = location?.state || {};

  //   console.log(plant);

  return (
    <div>
      <p className="text-5xl text-center font-bold my-3 text-cyan-400">
        Plant details
      </p>
      <div className="card bg-base-100 w-96 mx-auto my-10 shadow-sm">
        <figure className="h-52 overflow-hidden">
          <img className="w-full h-full object-cover" src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title"> {name} </h2>
          <p> {description}</p>
          <p> Category: {category}</p>
          <p>Price: $ {price}</p>
          <div className="card-actions justify-end">
            <button
              onClick={() => setCart((prv) => [...prv, location?.state])}
              className="btn btn-primary"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantDetails;
