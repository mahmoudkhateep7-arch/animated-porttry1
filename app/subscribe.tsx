import bgimage from '../public/assets/website/orange-pattern.jpg'

export default function Subscribe() {
  return (
    <section id={'bgimage1'} className={`h-48 bg-no-repeat bg-cover bg-center border `}>
      <div className={`flex flex-col items-center gap-3 h-full justify-center`}>
        <h3 data-aos='fade-up' data-aos-delay='500'
          className={`text-4xl font-semibold text-white max-[650px]:text-2xl px-8 text-center max-[400px]:text-xl max-[370px]:text-[16px] `}>Get Notified About New Products</h3>

        <div data-aos='fade-up' data-aos-delay='700'
          className={` w-full flex justify-center px-8 `}>
          <input className={`max-w-200 w-full text-xl max-[600px]:text-[14px] bg-white rounded-sm py-3 px-5 outline-none`} type="text" placeholder={'Enter Your Email'} /></div>
      </div>
    </section>
  )
}