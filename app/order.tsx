"use client"

import { useDispatch, useSelector } from "react-redux"
import { appstate, toggle } from "./store"
import { MouseEvent, useEffect, useRef } from "react"
import { FaX } from "react-icons/fa6"
import { AnimatePresence, motion } from "motion/react"
export default function Order() {
  const s = useSelector((state: appstate) => { return state.slice1 })
  const dispatch = useDispatch()
  const hclick = (e: MouseEvent) => {
    if (e.target == e.currentTarget) {
      dispatch(toggle())
    }

  }
  const hclick2 = (e: MouseEvent) => {
    dispatch(toggle())

  }

  return (
    <AnimatePresence>
      {s &&

        <motion.div
          onClick={hclick}

          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '-100%', opacity: 0 }}
          transition={{ duration: .5 }}
          className={`fixed flex px-4 items-center justify-center inset-0 h-screen z-100  bg-[#3333339b]`}>
          <div className={`w-100 bg-white py-5 px-4 rounded-2xl flex flex-col gap-5`}>
            <div className={`flex justify-between items-center text-xl`}><h3 className={`font-bold`}>Order</h3><FaX onClick={hclick2} className={`cursor-pointer`} /></div>
            <div className={` border flex h-10 rounded-2xl px-2  text-xl`}><input className={`w-full h-full outline-none border-none`} type="text" placeholder={'Name'} /></div>
            <div className={` border flex h-10 rounded-2xl px-2  text-xl`}><input className={`w-full h-full outline-none border-none`} type="text" placeholder={'Email'} /></div>
            <div className={` border flex h-10 rounded-2xl px-2  text-xl`}><input className={`w-full h-full outline-none border-none`} type="text" placeholder={'Address'} /></div>
            <div

              className={` text-white  flex justify-center items-center `}>
              <span className={`bg-linear-to-r px-4  rounded-full py-2  cursor-pointer from-primary to-secondry   `}

              >Oredr Noe</span>
            </div>

          </div>
        </motion.div>
      }
    </AnimatePresence>
  )
}