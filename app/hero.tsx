"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Image1 from "../public/assets/hero/women.png";
import Image2 from "../public/assets/hero/shopping.png";
import Image3 from "../public/assets/hero/sale.png";
import Image from "next/image";
import { Appdispatch, toggle } from "./store";
import { useDispatch } from "react-redux";
// import Slider from "react-slick";

const ImageList = [
  {
    id: 1,
    img: Image1,
    title: "Upto 50% off on all Men's Wear",
    description:
      "lorem His Life will forever be Changed dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    img: Image2,
    title: "30% off on all Women's Wear",
    description:
      "Who's there lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    img: Image3,
    title: "70% off on all Products Sale",
    description:
      "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];
export default function SlidingCarousel() {
  const [idx, setidx] = useState(0)
  const [stop, setstop] = useState(false)
  const dispatch: Appdispatch = useDispatch()

  const hclick2 = () => {
    dispatch(toggle())

  }

  useEffect(() => {
    if (stop) {
      // clearInterval(interval)
      return
    }
    const interval = setInterval(() => {
      setidx((p) => { return p == ImageList.length - 1 ? 0 : p + 1 })
    }, 2000);

    return () => { clearInterval(interval) }
  }, [stop])
  return (
    <div className="relative z-0 py-1m0  bg-gray-100 overflow-hidden ">


      {/* absoulte div rounded */}

      <div className={`absolute -z-1  bg-primary/40 rotate-45  rounded-3xl -translate-y-1/2 top-8 right-0 w-150 h-150`}></div>

      <AnimatePresence mode={'popLayout'}>
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: '-100%' }}
          exit={{ x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .5 }}
          className={`h-180 max-[840px]:gap-5  gap-10 max-[840px]:flex-col-reverse  flex items-center `} >
          <div className={`flex-1   flex flex-col gap-4 bg-damber-50`}>
            {/* get list from next destop */}
            <h2 data-aos-duration="500"
              data-aos={`${'zoom-in'}`}
              data-aos-delay='500'
              className={`text-5xl max-[500px]:px-10 px-20 max-[1300px]:text-4xl max-[800px]:text-2xl max-[500px]:text-xl font-bold max-[550px]:pb-1  pb-3`}>{ImageList[idx].title}</h2>
            <p data-aos={`${'zoom-in'}`} data-aos-delay='600'
              className={` px-20 max-[500px]:px-10 max-[1300px]:text-[18px] line-clamp-3 max-[1050px]:text-[14px] max-[700px]:text-xs`}>{ImageList[idx].description}</p>
            <span className={`text-xs px-20 max-[500px]:px-10`}>Hover over the button to stop the slider</span>
            <div

              className={`   text-white h-20 px-20 max-[500px]:px-10 flex items-center `}>
              <span className={`bg-linear-to-r px-4  rounded-full py-2  cursor-pointer from-primary to-secondry   `} onMouseEnter={() => { setstop(!stop) }}
                onMouseLeave={() => { setstop(false) }} onClick={hclick2}>Oredr Noe</span>
            </div>

          </div>
          <div data-aos={`zoom-out`}
            data-aos-delay='700'
            className={`flex-1 shrink-0 flex justify-center `}>
            <Image className={`h-100 min-h-80 max-[500px]:w-80 `} alt={ImageList[idx].title}
              src={ImageList[idx].img} width={400} height={400} /></div>
        </motion.div>
      </AnimatePresence>



    </div>
  );
}
