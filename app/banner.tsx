import BannerImg from "../public/assets/women/women2.jpg";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import Image from "next/image";
import { MdPayment } from "react-icons/md";
import { HiOutlineGift } from "react-icons/hi";
const arrof4 = [
  {
    icona: GrSecure,
    texte: 'Quality Products',
    bgProp: 'bg-blue-100',
    color: '#3b82f6'
  },
  {
    icona: IoFastFood,
    texte: 'Fast Delivery',
    bgProp: 'bg-orange-100',
    color: '#f97316'
  },
  {
    icona: MdPayment, // Changed for better relevance
    texte: 'Easy Payment',
    bgProp: 'bg-green-100',
    color: '#22c55e'
  },
  {
    icona: HiOutlineGift, // Changed from GrSecure to be unique
    texte: 'Get Offers',
    bgProp: 'bg-purple-100',
    color: '#a855f7'
  },
];


export default function Banner() {
  return (
    <section className={`py-20 border-t`}>
      <div className={`max-w-300 mx-auto max-[650px]:flex max-[650px]:flex-col gap-10 px-8 items-start grid grid-cols-2`}>

        {/* left */}
        <div data-aos-once='true' data-aos-delay='500' data-aos='zoom-in' className={``}>
          <Image alt={'banner'}
            width={350} height={350} className={`h-87.5 shadow-xl rounded-xl`} src={BannerImg} /></div>

        {/* right */}
        <div data-aos-once='true' data-aos-delay='500' data-aos='fade-up' className={`flex  flex-col max-[900px]:gap-3 gap-5`}>
          <h2 className={`text-4xl font-bold max-[900px]:text-3xl max-[700px]:text-2xl`}>Winter Sale upto 50% Off</h2>
          <p className={`text-sm max-[700px]:text-xs line-clamp-2`}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio</p>
          <div className={`flex flex-col gap-4 max-[900px]:gap-2`}>
            {arrof4.map((item) => {
              const Icona = item.icona
              return (

                <div className={`flex  items-center gap-4`} key={item.texte}>
                  <div className={`rounded-full ${item.bgProp} items-center justify-center  flex w-12 h-12`}>
                    <Icona style={{ color: item.color }} />
                  </div>
                  <span>{item.texte}</span>

                </div>
              )
            })}
          </div>


        </div>
      </div>
    </section>
  )
}