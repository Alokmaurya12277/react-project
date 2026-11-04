import { Route, Routes } from "react-router";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import NotFound from "./pages/NotFound";
import HomePage from "./pages/HomePage"



function App() {


  console.log();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9FS] text-stone-900 selection:bg-red-300 selection:text-red-600">

      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  )
}

export default App
