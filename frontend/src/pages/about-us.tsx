import { aboutImage } from "../assets/about-image1"
import aboutImage2 from "../assets/about-image2.png"

const AboutUs = () => {
  return (
    <section className="mx-auto container">
        <div className="py-10 flex ">
          <div className="lg:flex justify-center mx-20 md:justify-center hidden">
            <img
              src={aboutImage}
              alt="about-image1"
              className="min-h-[500px] min-w-[400px] rounded"
            />
          </div>
          <div className="flex flex-col gap-5 justify-center text-center md:text-left">
            <h1 className="text-primary text-4xl ">Welcome To Nk's Arena</h1>

            <p className="text-2xl">
              At NKSarena, we pride ourselves on offering a stunning selection of wigs and extensions crafted from the finest materials to ensure you always look and feel your best. Our expert team is here to help you find the perfect match to enhance your natural beauty and express your unique style.
            </p>
            <a href={"/image-gallery"} className="btn self-center">
              Make Inquiry
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-20">
          <img 
            src={aboutImage2}
            alt="aboutImage2"
            className="w-full"
          />
          <div className="text-primary text-3xl text-center">
            Are you ready for a fabulous new style? Look no further than NKSarena, your premier destination for high-quality wigs and extensions in Cameroon! Whether you're after a sleek, modern cut or luscious, voluminous locks, we've got you covered.
          </div>

          <a href="" className="btn self-center">
            Chat with Customers Service
          </a>

          {/* <ProductCards /> */}

        </div>
    </section>
  )
}

export default AboutUs
