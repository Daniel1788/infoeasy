import './index.css'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from "./pages/Home"
import Operatori from "./pages/Operatori/Operatori.jsx"
import Aritmetici from './pages/Operatori/Aritmetici.jsx'
import Testaritm from './pages/Operatori/Testaritm.jsx'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Atribuire from './pages/Operatori/Atribuire.jsx'
import Quizaritm from './pages/Operatori/Testartrib.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route path='' element={<Home />}/>
      <Route path='app/operatori' element={<Operatori />} />
      <Route path='app/operatori/aritmetici' element={<Aritmetici/>} />
      <Route path='app/operatori/atribuire' element={<Atribuire/>} />
      <Route path='app/operatori/atribuire/test' element={<Quizaritm/>} />
      <Route path='app/operatori/aritmetici/test' element={<Testaritm/>} />
      <Route path='/*' element={<div className='flex content-center justify-center text-3xl pt-20 pb-20 xl:h-5/6'><span className='text-red pr-5'>Error</span></div>} />
      <Route path='/login' element={<Login />}/>
      <Route path='/signup' element={<Signup />}/>
    </Route>
  )
)

function App() {
return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;