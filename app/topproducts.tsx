import Image from "next/image";
import Img1 from "../public/assets/shirt/shirt.png";
import Img2 from "../public/assets/shirt/shirt2.png";
import Img3 from "../public/assets/shirt/shirt3.png";
import { FaStar } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { toggle } from "./store";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Casual Wear",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    img: Img2,
    title: "Printed shirt",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    img: Img3,
    title: "Women shirt",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];



export default function TopProducts() {
  const dispatch = useDispatch()

  const hclick2 = () => {
    dispatch(toggle())

  }
  return (
    <section className={` py-10`}>
      <div className={`max-w-300 mx-auto px-8`}>
        {/* top  text */}
        <div className={`flex flex-col pb-30 gap-0.5 `}>
          <p data-aos-once={true} data-aos='fade-up' data-aos-duration='1000' className={`text-primary`}>Top Rated Products for you</p>
          <h2 data-aos-once={true} data-aos='fade-up' data-aos-duration='1000' className={`text-4xl font-bold max-[600px]:text-2xl `}>Best Products</h2>
          <p data-aos-once={true} data-aos='fade-up' data-aos-duration='1000' className={`text-sm text-gray-500 max-[600px]:text-xs`}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit asperiores modi Sit asperiores modi</p>
        </div>


        {/* grid */}
        <div className={`grid grid-cols-3 max-[800px]:gap-y-30 max-[800px]:gap-x-4 max-[]: max-[1100px]:gap-2 max-[800px]:grid-cols-2 max-[580px]:grid-cols-1 gap-14 p-1 `}>
          {ProductsData.map((item) => {
            return (
              <div data-aos='zoom-in' data-aos-once='true' data-aos-duration='1000' data-aos-delay='100' className={`fle flex-col relative group rounded-2xl  hover:bg-black duration-500 transition-all hover:text-white pt-20 bg-white shadow-xl`} key={item.id}>
                {/* absolute div */}
                <div className={`    absolute left-1/2 top-0 group-hover:-top-3 duration-300 transition-all -translate-y-1/2 -translate-x-1/2 `}>
                  <Image alt={item.title} className={`max-w-35`} width={140} height={140} src={item.img} />
                </div>



                {/* bottom hafl */}

                <div className={`px-6 pb-3 flex flex-col gap-1`}>
                  <div className={`flex justify-center gap-1 pt-7`}>
                    {[1, 2, 3, 4].map((item) => {
                      return (
                        <FaStar key={item} className={`text-primary`} />
                      )
                    })}
                  </div>
                  <h3 className={`text-center text-2xl font-semibold`}>{item.title}</h3>
                  <p className={`text-center text-sm line-clamp-2 `}>{item.description}</p>
                  <div className={`flex  justify-center pt-3`}>
                    <span onClick={hclick2} className={`px-5 py-2 rounded-xl bg-primary text-white hover:text-primary hover:bg-white duration-300 transition-all  cursor-pointer`}>Order Now</span>
                  </div>

                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
} 