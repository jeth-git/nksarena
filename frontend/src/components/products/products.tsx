import { useEffect, useState, type FC } from 'react'
import { MdOutlineSearch } from 'react-icons/md';
import ProductCards from './product-cards';
import type { productsType } from '../../types/types';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import { FaAngleDown, FaAngleRight } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

interface ProductListProps {
    products: productsType[],
    showPagination?: boolean
}


const categoryData = [
  { id: 1, name: 'All' },
  { id: 2, name: 'Braids Extension' },
  { id: 3, name: 'Braids intention' }
]




const products: FC<ProductListProps> = ({products, showPagination = false}) => {

    const [selectedCategory, setselectedCategory] = useState(categoryData[0])
    const [query, setQuery] = useState("")
    const [currentPage, setCurrentPage] = useState(1)

    useEffect(() => {
        setCurrentPage(1)
    }, [query, selectedCategory])
   
    let filteredProducts = [...products]
    filteredProducts = filteredProducts.filter((product) => (product.model.toLocaleLowerCase().includes(query)))

    filteredProducts = filteredProducts.filter((product) => (selectedCategory.name === "All" ? product : product.category.toLocaleLowerCase() === selectedCategory.name.toLocaleLowerCase())) 

    // Calculate paginated data
    
    let itemsPerPage
    
    itemsPerPage = 6
    const startIndex = (currentPage - 1) * itemsPerPage
    const currentProducts = filteredProducts.slice(
        startIndex,
        startIndex + itemsPerPage
    )
    const totalPages = Math.ceil(filteredProducts.length/ itemsPerPage)

    const handlePageChange = (pageNumber: number) => setCurrentPage(pageNumber);

    
    
  return (
    <div className='pt-5 w-full overflow-hidden'>
      <div className='mt-10 flex items-end flex-col sm:flex-row sm:justify-end gap-5 '>
        <div className='border border-primary rounded-lg  max-w-[200px] h-[40px] relative'>
            <input 
                type="text" 
                placeholder='search here' 
                value={query} 
                className='flex items-center h-full ml-4 w-[300px] outline-none'
                onChange={(e) => setQuery(e.target.value)}
            />
            <div className='absolute right-2 top-0 text-4xl text-primary cursor-pointer'>
                <MdOutlineSearch />
            </div>
        </div>
        <div>
            
            <Listbox value={selectedCategory} onChange={setselectedCategory}>
                <ListboxButton className={"border border-primary rounded-lg bg-white min-w-[200px] h-[40px] flex items-center justify-between px-5 relative text-gray-500 outline-none"}>
                    {selectedCategory.name}
                    <div className='text-primary text-2xl'>
                        <FaAngleDown />
                    </div>
                </ListboxButton>
                <ListboxOptions className={"border border-primary rounded-lg bg-white min-w-[200px] h-[100px] absolute z-10 outline-none"} anchor="bottom">
                {
                    categoryData.map((category, index) => (
                            
                        <ListboxOption key={index} value={category} className={"data-focus:bg-primary data-focus:text-white px-5 pt-2 text-gray-500"}>
                            {category.name}
                        </ListboxOption>
                    
                    ))
                }
                </ListboxOptions> 
            </Listbox>
        
        </div>
      </div>
      <div className='pt-10'>
        <div className='flex flex-col items-center gap-5 sm:flex-row sm:flex-wrap sm:justify-evenly sm:items-start'>
            {
                currentProducts.map((product, index) => (
                    <div key={index}>
                        <ProductCards product={product}/>
                    </div>
                ))
            }
        </div>
      </div>
      {/* view more */}
      {
        !showPagination && 
        <div className='py-3'>
            <NavLink 
                to={'./image-gallery'} 
                className={'flex justify-end items-center text-primary'}
            >
                View More <FaAngleRight /><FaAngleRight />
            </NavLink>
        </div>
      }
      
      {/* Pagination  */}
      {
        showPagination &&
      
        <div className="flex justify-center md:justify-end mt-4">
            <button
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="px-4 py-2 bg-primary text-white rounded mr-2 disabled:opacity-50"
            >
            Previous
            </button>
            <span className="px-4 py-2">
            Page {currentPage} of {totalPages}
            </span>
            <button
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="px-4 py-2 bg-primary text-white rounded ml-2 disabled:bg-primary/50"
            >
            Next
            </button>
        </div>
      }
    </div>
  )
}

export default products
