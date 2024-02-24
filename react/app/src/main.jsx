import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
// import '@fontsource/inter';
import App from './App.jsx';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
      <main>
        <div className='w-full bg-white h-screen'>
          <App />
        </div>
      </main>
  </React.StrictMode>
)
