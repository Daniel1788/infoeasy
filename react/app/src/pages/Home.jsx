import Tabs from "../components/Tabs";
import Footer from "../components/Footer";

function Home() {
    return (
      <> 
        <div className="flex flex-wrap flex-col justify-center content-center h-screen w-full bg-white">
          <h1 className="text-darkblue text-7xl font-bold text-center pb-10">
            Info<span className="text-red">Easy</span>
          </h1>
          <h1 className="text-darkblue text-2xl p-5">
            Invata informatica mai usor si in ritmul tau
          </h1>
        </div>
        <div className="w-screen h-auto">
          <Tabs/>
        <Footer/>
        </div>
      </> 
    );
  }

export default Home
  