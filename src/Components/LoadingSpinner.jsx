import { PacmanLoader } from "react-spinners";

const LoadingSpinner = () => {
  return (
    <div className=" min-h-[calc(100vh-285px)] flex justify-center items-center ">
      <PacmanLoader color={"purple"} />
    </div>
  );
};

export default LoadingSpinner;
