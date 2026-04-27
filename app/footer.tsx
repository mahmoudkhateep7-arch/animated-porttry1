import Image from "next/image";
import logoimage from "../public/assets/logo.png";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

const FooterLinks = [
  {
    title: "Home",
    link: "/#",
  },
  {
    title: "About",
    link: "/#about",
  },
  {
    title: "Contact",
    link: "/#contact",
  },
  {
    title: "Blog",
    link: "/#blog",
  },
];
const socialArray = [
  FaFacebook,
  FaInstagram,
  FaLinkedin,


]

const contactArray = [
  { FaLocationArrow, texto: 'Noida, Uttar Pradesh' },
  { FaMobileAlt, texto: '+91 123456789' },

]


export default function Footer() {
  return (
    <footer id={`bgimage2`} className={`px-10 max-[500px]:px-4 pb-40 py-10 bg-no-repeat bg-cover text-white`}>
      {/* wrapper */}
      <div data-aos='zoom-in' data-aos-delay='500'
        data-aos-once='true' data-aos-duration='1000'
        className={`flex  max-[920px]:flex-col items-start `}>
        {/* left div */}
        <div className={`flex-1 max-[920px]:pb-4 flex relative gap-2 bottom-2 items-center `}>
          {/* <Image  */}
          <div><Image className={`w-10 h-auto`} alt={`logo`} src={logoimage} width={40} height={40} /></div>
          <span className={`text-3xl font-bold`}>Shopsy</span>
        </div>


        {/* right div  */}
        <div className={`flex-2 max-[500px]:flex-col flex max-[920px]:gap-4   max-[920px]:w-full items-`}>
          {/* first div adn second */}
          {[1, 2].map((item) => {
            return (
              <div className={`flex  ${item == 1 ? 'max-[710px]:flex-none ' : 'max-[920px]:flex-none'} flex-1 gap-1 max-[500px]:gap-2 max-[500px]:flex-row max-[500px]:items-center flex-col`} key={item}>
                <h3 className={`pb-4 max-[500px]:pb-0 max-[500px]:flex-1 max-[500px]:text-sm max-[500px]:pr-1 text-2xl max-[1300px]:text-xl font-semibold`}>{item == 1 ? 'Imoprtant Links' : 'Links'}</h3>
                {FooterLinks.map((oneobj) => {
                  return (
                    <a className={`duration-300 transition-all hover:translate-x-2 hover:text-primary w-fit`} href={oneobj.link} key={oneobj.title}>{oneobj.title}</a>
                  )
                })}
              </div>
            )
          })}



          {/* third div */}
          <div className={`flex-1  pt-1`}>
            {/* socail div */}
            <div className={`flex gap-3 items-center `}>
              {socialArray.map((Item, idx) => {
                return (
                  <Item className={`text-3xl`} key={idx} />
                )
              })}

            </div>

            {/* other 2 divs */}
            <div className={`pt-5`}>
              {contactArray.map(({ texto, FaLocationArrow, FaMobileAlt }) => {

                return (
                  <div className={`flex pb-3 items-center gap-4`} key={texto}>

                    {FaLocationArrow &&
                      <FaLocationArrow />

                    }

                    {FaMobileAlt &&
                      <FaMobileAlt />

                    }

                    <p>{texto}</p>

                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </div>
    </footer>
  )
}