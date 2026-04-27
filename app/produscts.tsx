import Image from "next/image";
import Img1 from "../public/assets/women/women.png";
import Img2 from "../public/assets/women/women2.jpg";
import Img3 from "../public/assets/women/women3.jpg";
import Img4 from "../public/assets/women/women4.jpg";
import { FaStar } from "react-icons/fa6";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Women Ethnic",
    rating: 5.0,
    color: "white",
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img2,
    title: "Women western",
    rating: 4.5,
    color: "Red",
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img3,
    title: "Goggles",
    rating: 4.7,
    color: "brown",
    aosDelay: "400",
  },
  {
    id: 4,
    img: Img4,
    title: "Printed T-Shirt",
    rating: 4.4,
    color: "Yellow",
    aosDelay: "600",
  },
  {
    id: 5,
    img: Img2,
    title: "Fashin T-Shirt",
    rating: 4.5,
    color: "Pink",
    aosDelay: "800",
  },
];
// h-220px w-150px 
export default function Products() {
  return (
    <section className={`bg-amber-50`}>
      <div className={`max-w-300 mx-auto p-8`}>
        {/* top text */}
        <div className={`flex flex-col pb-8 items-center text-center`}>
          <p data-aos-once={true} data-aos='fade-up' data-aos-duration='1000' className={`text-primary`}>Top Selling Products for you</p>
          <h2 data-aos-once={true} data-aos='fade-up' data-aos-duration='1000' className={`text-4xl font-bold `}>Products</h2>
          <p data-aos-once={true} data-aos='fade-up' data-aos-duration='1000' className={`text-sm text-gray-500`}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit asperiores modi Sit asperiores modi</p>

        </div>


        {/* grid */}
        <div className={`grid grid-cols-5   max-[800px]:grid-cols-3 max-[550px]:grid-cols-2 max-[380px]:grid-cols-1 gap-5`}>
          {ProductsData.map((item) => {
            return (
              <div data-aos-duration='1000'
                data-aos-once={true} data-aos={'fade-up'}
                data-aos-delay={item.aosDelay} key={item.id}
                className={` w-37.5 max-[380px]:w-full  max-[380]:flex max-[380]:items-center max-[380px]:flex-col`}>
                <div><Image alt={item.title} src={item.img} width={150} height={220} className={`h-55 max-[380px]:w-70  w-37.5`} /></div>
                <h3 className={`font-semibold pt-3`}>{item.title}</h3>
                <h5 className={`text-sm`}>{item.color}</h5>
                <div className={`flex items-center gap-1`}>
                  <div><FaStar className={`text-primary`} /></div>
                  <div>{item.rating}</div>
                </div>

              </div>
            )
          })}
        </div>
        <div className={`flex justify-center pt-8`}>
          <span className={`px-5 py-2 rounded-xl bg-primary  cursor-pointer`}>View All Products</span>
        </div>


      </div>
    </section>
  )
}