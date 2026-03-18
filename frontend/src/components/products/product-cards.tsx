import { FaHeart, FaShoppingCart} from "react-icons/fa"
import { FaShuffle} from "react-icons/fa6"
import { FiEye } from "react-icons/fi"

import { type productsType } from "../../types/types"
import Tooltip from "../tooltip"
import type { FC } from "react"

interface ProductCardProps {
    product: productsType;
}


const ProductCards: FC<ProductCardProps> = ({product}) => {
  return (
    <button className="mx-10 w-[325px] sm:w-[300px] h-[500px]  border border-transparent hover:border-primary duration-300 relative group pb-30">
      <div className="relative">
        <img
            src={product.image}
            alt=""
            className="w-full h-[400px] object-cover"
        />
        <div 
            className="w-[90%] h-[40px] absolute bottom-5 group-hover:lg:bottom-5 lg:-bottom-10 transition-all left-[50%] -translate-x-[50%] flex items-center justify-evenly bg-white text-gray-500"
        >
            <Tooltip infoText="add to cart" >
            <FaShoppingCart
                className="cursor-pointer hover:text-primary"
            />
            </Tooltip>
            {/* tooltip */}

            <Tooltip infoText="Add to wishlist">
            <FaHeart 
                className="cursor-pointer hover:text-primary"
            />
            </Tooltip>

            <Tooltip infoText="Compare">
            <FaShuffle 
                className="cursor-pointer hover:text-primary"
            />
            </Tooltip>
            <Tooltip infoText="Quick view">
            <FiEye
                className="cursor-pointer hover:text-primary"
            />
            </Tooltip>
        </div>
      </div>
      <div className="w-full h-[100px] flex flex-col items-center gap-2 py-2 bg-white shadow-sm absolute bottom-0">
        <h6 className="hover:text-primary text-gray-500 cursor-pointer text-sm">
            {product.category}
        </h6>
        <p className="cursor-pointer hover:text-primary">
            {product.model}
        </p>
        <div className="flex">
            <p className="text-gray-500 line-through">
                {product.oldPrice} CFA
            </p>
            <p className="text-primary">
                {product.newPrice} CFA
            </p>
        </div>
      </div>

    </button>
  )
}

export default ProductCards
