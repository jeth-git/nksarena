import { useEffect, useState } from "react"
import axios from "axios"
import Products from "../components/products/products"
import type { productsType } from "../types/types"

const ImageGallery = () => {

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
    <section className="container mx-auto w-full">
      <Products products={products} showPagination={true} />
    </section>
  )
}

export default ImageGallery
