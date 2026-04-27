"use client"
import { Quote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useState } from "react";

const TestimonialData = [
  {
    id: 1,
    name: "Victor",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Satya Nadella",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Virat Kohli",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 5,
    name: "Sachin Tendulkar",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/103/103",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [visableobjects, setVisableobjects] = useState([
    TestimonialData[index % TestimonialData.length],
    TestimonialData[(index + 1) % TestimonialData.length],
    TestimonialData[(index + 2) % TestimonialData.length],
    TestimonialData[(index + 3) % TestimonialData.length],
  ])
  const updateVisableObjects = () => {
    const w = window.innerWidth;
    if (w < 600) {
      setVisableobjects(
        [
          TestimonialData[index % TestimonialData.length],
        ]
      )
    }
    if (w < 1000 && w >= 600) {
      setVisableobjects(
        [
          TestimonialData[index % TestimonialData.length],
          TestimonialData[(index + 1) % TestimonialData.length],

        ]
      )
    }
    if (w >= 1000) {
      setVisableobjects(
        [
          TestimonialData[index % TestimonialData.length],
          TestimonialData[(index + 1) % TestimonialData.length],
          TestimonialData[(index + 2) % TestimonialData.length],

        ]
      )
    }

  }

  useEffect(() => {
    updateVisableObjects()
  }, [index])
  useEffect(() => {
    window.addEventListener('resize', updateVisableObjects)
    return () => { window.removeEventListener('resize', updateVisableObjects) }
  }, [index])
  useEffect(() => {
    const interval1 = setInterval(() => {
      setIndex((p) => { return p != TestimonialData.length ? p + 1 : 0 })
    }, 2400);
  }, [])
  return (

    <section className={`bg-gray-100 py-10 `}>
      <div className={` `}>
        {/* top text */}
        <div className={`flex flex-col px-20 pb-16 items-center text-center`}>
          <p data-aos-once={true} data-aos='fade-up' data-aos-duration='1000' className={`text-primary`}>What our customers are saying</p>
          <h2 data-aos-once={true} data-aos='fade-up' data-aos-duration='1000' className={`text-4xl font-bold `}>Testimonials</h2>
          <p data-aos-once={true} data-aos='fade-up' data-aos-duration='1000' className={`text-sm text-gray-5n00`}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit asperiores modi Sit asperiores modi</p>
        </div>

        {/* animated grid */}
        <div

          className={`grid grid-cols-3 px-20 max-[1000px]:px-8  gap-4 max-[1000px]:grid-cols-2 max-[600px]:grid-cols-1  overflow-hidden  `}>
          <AnimatePresence initial={false} mode={'popLayout'}>

            {visableobjects.map((oneObj, idx) => {
              if (visableobjects.length == 4) { return }

              return (

                <motion.div layout key={oneObj.id}
                  initial={{ x: '100%', opacity: 0 }}
                  transition={{ duration: .5 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-100%', opacity: 0 }}
                  className={`w- bg-primary/10 rounded-2xl  px-3 py-2`}>
                  {/* img */}
                  <div><Image className={`h-20 w-20 rounded-full`}
                    alt={oneObj.name} src={oneObj.img} width={80} height={80} /></div>
                  <div className={`flex  justify-end pb-3 pt-1`}>
                    <Quote className={`text-gray-600 text-9xl`} fill={'#4a5565'} /></div>
                  <p>{oneObj.text}</p>
                  <h4 className={`text-2xl font-semibold py-1.5`}>{oneObj.name}</h4>
                </motion.div>

              )
            })}
          </AnimatePresence>

        </div>


      </div>
    </section>
  )
}