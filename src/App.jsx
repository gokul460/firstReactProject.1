import { useState } from 'react'

import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx"
import Footer from './components/Footer.jsx';


export default function App() {
 

  return (
    <>
      <section className="flex justify-center items-center w-screen h-screen">
        <div className="bg-[#5c5b5b] h-auto w-90 flex-col px-18 py-5">
          <div className="rounded-lg overflow-hidden">
          
            <Header />
            <Main />
            <Footer />
         
          </div>
        </div>
      </section>
    </>
  );
}


