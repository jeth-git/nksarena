import { useEffect, useState } from "react"
import axios from "axios"

import Slider from "../components/slider"
import { type productsType } from "../types/types"
import Insights from "../components/insights"
import { NavLink } from "react-router-dom"
import Products from "../components/products/products"


const Home = () => {
  const [products, setProducts] = useState<productsType[]>([{
    image: "",
    category: "",
    model: "",
    oldPrice: 0,
    newPrice: 0
  }])

  useEffect(() => {
      const productsFunction = async() => {
        try{
          const res = await axios.get("http://localhost:5000/products")
          setProducts(res?.data)
        }
        catch(error){
          console.error('Error fetfching data: ', error)
        }

      }
      productsFunction()
  }, [products])
  return (
    <section>
      {/* slider  */}
      <Slider />
      {/* details  */}
      <div className="container mx-auto py-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="md:flex justify-center md:justify-start hidden">
          <img
            src="https://nksarena.com/wp-content/uploads/2024/09/twist-08.jpeg"
            alt="twist-08"
            className="max-h-[650px] min-h-full rounded"
          />
        </div>
        <div className="flex flex-col gap-5 justify-center items-center md:items-start">
          <h6 className="text-sm tracking-wide text-primary">ABOUT NK'S WIGS</h6>
          <h1 className="text-primary text-4xl md:text-5xl text-center md:text-left">Exclusive Collections of French curls Extensions, wigs and twist</h1>

          <p className="text-sm text-gray-500 text-center md:text-left">
            Step into confidence and style with our stunning collection of wigs, designed to enhance your natural beauty and elevate your everyday look. Whether you're aiming for a bold new style or a classic elegance, our high-quality wigs offer the perfect blend of comfort and glamour.
          </p>
          <NavLink to={"/image-gallery"} className="btn">
            View More Product
          </NavLink>
        </div>
      </div>
      {/* products  */}
      <div className="container mx-auto flex flex-col items-center">
        <h1 className="text-primary text-5xl text-center">
          Our Products
        </h1>
        <div >
          <Products products={products} />
        </div>
        
      </div>
      <div className="container mx-auto pt-20">
        <div className='w-full flex flex-col items-center mb-10 md:hidden'>
            <p className='text-primary'>WHY US?</p>
            <p className='text-black text-2xl text-center'>Reason you would like NK's Collections</p>
        </div>
        <Insights />
      </div>
    </section>
  )
}

export default Home
