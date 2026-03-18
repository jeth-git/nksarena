import { useState, useEffect } from 'react';
import { FaAngleLeft, FaAngleRight} from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const sliderData = [
    {
        image:"https://picsum.photos/101/101",
        headerText:  "NKSARENA'S",
        text: "YOUR BEAUTY OUR CROWN",
        buttonText: "New Arrivals",
        link: "image-gallery"
    },
    {
        image: "https://picsum.photos/201/101",
        headerText: "",
        text: "ABOUT US",
        buttonText: "LEARN MORE",
        link: "about-us"
    },
    {
        image: "https://picsum.photos/301/101",
        headerText: "",
        text: "Amazing extensions french curls",
        buttonText: "View Gallery",
        link: "image-gallery"
    }
]

const Slider = () => {
    const [slide, setSlide] = useState(0);

    const handlePrev  = () => {
        if(slide == 0)
        {
            setSlide(sliderData.length - 1)
        }
        else
        {
            setSlide((prev) => prev - 1)
        }
    }

    const handleNext = () => {
        if(slide < sliderData.length - 1)
            setSlide((next) => next + 1)
        else if(slide === sliderData.length - 1)
            setSlide(0)
    }

    useEffect(() => {
        
        const interval = setInterval(() => {
            handleNext()
            
        }, 4000);

        return () => clearInterval(interval);
    }, [slide]); 

    return (
        <div className="w-full h-[500px] overflow-hidden relative group">
            <div 
                className="flex h-full transition-transform duration-700 ease-in-out will-change-transform"
                style={{ transform: `translateX(-${slide * 100}%)` }}
            >
                {sliderData.map((data, index) => (
                    <div key={index} className="min-w-full h-full relative">
                        <img 
                            src={data.image}
                            alt={data.headerText}
                            className="w-full h-full object-cover"
                        />
                        {/* Overlay*/}
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4 text-white">
                            <h2 className="text-4xl font-bold mb-2">{data.headerText}</h2>
                            <p className="text-2xl mb-6 opacity-90">{data.text}</p>
                            <NavLink to={data.link} className="font-semibold btn hover:bg-primary/90 cursor-pointer">
                                {data.buttonText}
                            </NavLink>
                        </div>
                    </div>
                ))}
            </div>
            {/* Arrows  */}
            <div className='w-full absolute top-[50%] left-0 text-primary text-5xl hidden lg:flex justify-between px-10'>
                <button 
                    onClick={handlePrev} 
                    className='hover:bg-primary rounded-full hover:text-white cursor-pointer'
                >
                    <FaAngleLeft />
                </button>
                <button 
                    onClick={handleNext}
                    className='hover:bg-primary rounded-full hover:text-white cursor-pointer'
                >
                    <FaAngleRight />
                </button>
            </div>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {sliderData.map((_, i) => (
                    <button 
                        key={i}
                        onClick={() => setSlide(i)}
                        className={`h-2 transition-all rounded-full ${slide === i ? "w-8 bg-primary" : "w-2 bg-primary/50"}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Slider;
