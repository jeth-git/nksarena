import wig1 from '../assets/wig-1.png'
import wig2 from '../assets/wig-2.png'
import wig3 from '../assets/wig-3.png'
import wig4 from '../assets/wig-4.png'


const insightsData = [
    {
        image: wig1,
        title: "Unmatched Quality",
        text: "We source only the finest materials, ensuring our wigs and extensions are durable, natural-looking, and comfortable. Our products undergo rigorous quality checks to guarantee that you receive nothing but the best."
    },
    {
        image: wig2,
        title: "Personalized Services",
        text: "We understand that every client has unique needs and preferences. Our expert team offers personalized consultations to help you select the perfect wig or extension that complements your style and enhances your natural beauty."
    },
    {
        image: wig3,
        title: "Wide range of collections",
        text: "Whether you're looking for sleek and straight, voluminous curls, or anything in between, we have a vast selection of styles, lengths, and colors to match any occasion and personality."
    },
    {
        image: wig4,
        title: "Competitive Pricing",
        text: "Enjoy premium quality without breaking the bank. We offer competitive prices and regular promotions to ensure you get the best value for your investment"
    }
]
const Insights = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2'>
      <div className='overflow-hidden mr-30 relative'>
        <img
            className='hidden md:block h-full object-cover'
            src='https://picsum.photos/701/101'
            alt=''
        />

        <div className='absolute inset-0 bg-black/70 flex flex-col items-center w-full'>
            <p className='text-primary'>WHY US?</p>
            <p className='text-white text-2xl text-center'>Reason you would like NK's Collections</p>
        </div>
        
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
        {
            insightsData.map((insight, index) => (
                <div key={index} className='flex flex-col gap-5 items-center'>
                    <img
                        className='w-20 h-20'
                        src={insight.image}
                    />
                    <p className='font-semibold'>{insight.title}</p>
                    <p className='font-medium text-gray-500 text-center'>{insight.text}</p>
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default Insights
