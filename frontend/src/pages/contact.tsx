import { FaEnvelope, FaPhone } from "react-icons/fa"
import { MdOutlineLocationOn } from "react-icons/md"
import MyMap from "../components/map"
import MyMap2 from "../components/map2"

const contactData = [
  {
    text: "Fakoship Plaza Clerk quarters Buea, Cameroon",
    icon: <MdOutlineLocationOn />
  },
  {
    text: "+ 237 671 507 654",
    icon: <FaPhone />
  },
  {
    text: "support@nksarena.com",
    icon: <FaEnvelope />
  }
]
const Contact = () => {
  return (
    <section className="pt-5">
      <div className="flex flex-col md:flex-row container mx-auto px-4 md:gap-10">
        <div>
          <p className="text-3xl font-semibold">
            We'd love to hear from you!Send us a message or email us.
          </p>
          <div>
            {
              contactData.map((contact) => (
                <div className="border-b border-gray-300 p-5 flex gap-5 items-center md:mb-20">
                  <div className="border border-gray-400 rounded-full p-5 text-3xl">{contact.icon}</div>
                  <div className="text-gray-400">{contact.text}</div>
                </div>
              ))
            }
          </div>

        </div>
        <div className="basis-[60%]">
          <p className="my-10 text-gray-500">Drop a message</p>
          <form action="#" className="w-full flex flex-col gap-10">
            <input 
              type="text" 
              placeholder="Your name*"
              className="border border-gray-300 text-gray-900 p-3 outline-none" 
            />
            <input 
              type="email" 
              placeholder="Your email*" 
              className="border border-gray-300 text-gray-900 p-3 outline-none"
            />
            <textarea
              className="border border-gray-300 text-gray-900 p-3 h-[300px] outline-none"
              placeholder="Message"
            >
            </textarea>

            <button className="btn self-center">Send Message</button>
          </form>
          
        </div>
      </div>
      <div className="w-full">
        <MyMap2 />
      </div>
        
    </section>
  )
}

export default Contact
