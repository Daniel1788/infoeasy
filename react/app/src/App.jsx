import TopNavBar from "./components/Navbar";
import Home from "./pages/Home"

function App() {

return (
    <>
      <div className="flex justify-between content-center">
        <TopNavBar/>
      </div>
      <Home></Home>
    </>
  );
}

export default App;