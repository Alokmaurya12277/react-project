import { Route, Routes, useLocation } from "react-router";
import Footer from "./common/Footer";
import Navbar from "./common/Navbar";
import NotFound from "./pages/NotFound";
import HomePage from "./pages/HomePage"
import { useEffect } from "react";
import EventDetailsPage from "./pages/EventDetailsPage";
import { Toaster } from "sonner";
import FavoritesPage from "./pages/FavoritesPage";
import ExplorePage from "./pages/ExplorePage";

function ScrollToTop(){
  const {pathname} = useLocation()
  useEffect(()=>{
    window.scrollTo({top:0})
  },[pathname])
}

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9FS] text-stone-900 selection:bg-red-300 selection:text-red-600">
       <ScrollToTop/>
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
           <Route path="/events/:slug" element={<EventDetailsPage/>}/>         
           <Route path="/favorites" element={<FavoritesPage/>}/>         
           <Route path="/explore" element={<ExplorePage/> }/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <Toaster position="top-center" richColors
        toastOptions={{
          style: {
            borderRadius: "1rem",
            border: "1px solid #EBE8DF",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: "13px",
          },
        }}/>
    </div>
  )
}

export default App
