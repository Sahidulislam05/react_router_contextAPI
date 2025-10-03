import { useLoaderData } from "react-router";
import PlantCard from "../Components/PlantCard";

const Home = () => {
  // const [plants, setPlants] = useState([]);
  // useEffect(() => {
  //   fetch("https://openapi.programming-hero.com/api/plants")
  //     .then((res) => res.json())
  //     .then((data) => setPlants(data?.plants));
  // }, []);

  const { plants } = useLoaderData();

  return (
    <div>
      <p className="text-5xl text-center font-bold my-3 text-cyan-400">
        Plant Card
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 py-8">
        {plants.map((plant) => (
          <PlantCard key={plant?.id} plant={plant}></PlantCard>
        ))}
      </div>
    </div>
  );
};

export default Home;
