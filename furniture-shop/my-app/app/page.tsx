import Image from "next/image"
import Navbar from "./component/Navbar/Navbar";
import HeroSection from "./component/HeroSection/HeroSection";
import Browse from "./component/Browse/Browse";
import Products from "./component/Products/Products";
import Footer from "./component/Footer/Footer";

export default function Home() {
  return (
    <>
      
      <HeroSection />
      <Browse/>
      <Products/>
      
    </>

  );
}
