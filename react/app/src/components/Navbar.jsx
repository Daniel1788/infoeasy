import {Logo} from "./Logo.jsx";
import Navmenu from "./Navmenu.jsx";
import Avatar from '@mui/joy/Avatar';


export default function Navbar() {

  return (
    <>
        <div className="bg-darkred w-full flex justify-around h-14 content-center pt-2">
        <div>
        <Navmenu ></Navmenu>
        </div>
        <a href="#"><Logo color="white"></Logo></a>
          <div className="flex justify-center content-center">
            <Avatar className="text-white" variant="soft">D</Avatar>
          </div>
        </div>
    </>
  );
}