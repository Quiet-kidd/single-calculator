import '../index.css'
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
<div className="h-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="text-center text-six md:text-2xl lg:text-3xl flex flex-col items-center justify-center gap-4">
        <p>So you are lacking in physical, mental, spiritual and emotional human touch? Well you're here so of course you are, the real question is how loveless are you?</p>
          <Link to="/quiz">
               <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Get Started
          </button>
          </Link>
      
        </div>
       
      
      </div>
    </>
  );
};

export default Home;