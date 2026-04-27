"use client"
import Image from "next/image";
import logoimage from '../public/assets/logo.png'
import lightmodeimg from '../public/assets/website/light-mode-button.png'
import darkmodeImg from '../public/assets/website/dark-mode-button.png'
import { IoMdSearch } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { Appdispatch, toggle } from "./store";
import { useDispatch } from "react-redux";

export default function TopNav() {
  const dispatch: Appdispatch = useDispatch()
  const hclick = () => {
    dispatch(toggle())
  }
  return (
    <div data-aos-duration='1000' data-aos='zoom-in'
      className={`bg-primary/40  py-2 max-[770px]:flex-col px-12 gap-4 
        flex items-center justify-between`}>
      {/* left */}
      <div className={`flex items-center gap-2 text-3xl font-bold`}>
        <div><Image className={`w-10 h-auto`} alt={`logo`} src={logoimage} width={40} height={40} /></div>
        <span>Shopsy</span>
      </div>

      {/* right */}

      <div className={`flex items-center  max-[770px]:w-full max-[500px]:gap-2  max-[770px]:justify-center gap-5`}>
        {/* input */}
        <div className={`flex hover:border-black/30  border-transparent border hover:cursor-pointer group bg-white rounded-full px-2 items-center justify-between w-fit gap-2 duration-300 transition-all`}>
          <input placeholder={'search'} className={`border-none py-1.5  sm:group-hover:w-75 w-50 max-[500px]:w-30 duration-300 transition-all    outline-none`} type="text" />
          <IoMdSearch size={15} className={`relative  top-px`} />
        </div>


        {/* order */}
        <div onClick={hclick} className={`flex justify-center items-center px-2 md:hover:pl-3 md:hover-gap-5 text-white rounded-full group cursor-pointer  bg-primary`}>
          <span className={`w-0 overflow-hidden capitalize md:group-hover:w-20 duration-300 transition-all text-2xl`}>order</span>
          <FaCartShopping size={15} className={`relative `} />

        </div>



        {/* dark light mode */}
        <div className={`relative `}>
          <div className={``}>
            <Image className={`w-12.5 `} alt={'light mode'} src={lightmodeimg} width={50} height={50} />
          </div>



          <div className={`absolute cursor-pointer inset-0`}>
            <Image className={`w-12.5  `} alt={'light mode'} src={darkmodeImg} width={50} height={50} />

          </div>

          <div className={`absolute inset-0 cursor-pointer    `}>
            <Image className={`w-12.5 `} alt={'light mode'} src={lightmodeimg} width={50} height={50} />

          </div>
        </div>



      </div>


      {/* absoulte */}




    </div>
  )
}