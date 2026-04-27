"uce client"
import { FaCaretDown } from "react-icons/fa6";

const Menu = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "Top Rated",
    link: "/#services",
  },
  {
    id: 3,
    name: "Kids Wear",
    link: "/#",
  },
  {
    id: 4,
    name: "Mens Wear",
    link: "/#",
  },
  {
    id: 5,
    name: "Electronics",
    link: "/#",
  },
];

const DropdownLinks = [
  {
    id: 1,
    name: "Trending Products",
    link: "/#",
  },
  {
    id: 2,
    name: "Best Selling",
    link: "/#",
  },
  {
    id: 3,
    name: "Top Rated",
    link: "/#",
  },
];


export default function LowerNav() {
  return (
    <div data-aos='zoom-in'
      data-aos-duration='1000'
      className={`shadow relative z-10 max-[700px]:hidden  max-[850px]:gap-2  shadow-black/20  pt-1 pb-2 justify-center items-center flex gap-4`}>

      {/* normal links */}
      {[Menu.map((item) => {
        return (
          <a className={`px-4 max-[380px]:text-sm max-[700px]:text-center max-[700px]:text-sm max-[850px]:px-2 hover:text-primary duration-300 transition-all`} key={item.id} href={item.link}>{item.name}</a>
        )
      })]}


      {/* dropdown link  */}
      <div className={` z-10 group max-[380px]:text-sm  max-[700px]:flex max-[700px]:justify-center`}>
        <div className={`relative`}>
          <a className={`px-4 group-hover:text-primary   max-[850px]:px-2   flex items-center gap-1 duration-300 transition-all`} href={DropdownLinks[0].link}>
            <span>{DropdownLinks[0].name}</span>
            <FaCaretDown className="transition-all relative group-hover:top-0.5 top-px duration-300 group-hover:-rotate-180 " />

          </a>

          <div className={`absolute z-1000 duration-300 transition-all group-hover:h-35 h-0 right-0 left-0 overflow-hidden flex items-center`}>
            <div className={` border border-black/20 gap-2 bg-white text-black flex px-1.5   flex-col w-full`}>
              {[DropdownLinks.map((item) => {
                return (
                  <a className={`hover:bg-primary/20 px-2 py-1 duration-300 transition-all`} href={item.link} key={item.id}>{item.name}</a>
                )
              })]}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}