"use client"
import { useSelector } from 'react-redux'
import Banner from './banner'
import Footer from './footer'
import Hero from './hero'
import LowerNav from './lowernav'
import Order from './order'
import Products from './produscts'
import './style.css'
import Subscribe from './subscribe'
import Testimonials from './testemonials'
import TopNav from './topnav'
import TopProducts from './topproducts'
import { appstate } from './store'


export default function App() {
  const s = useSelector((state: appstate) => { return state.slice1 })

  return (
    <div >
      {/* order aboulte */}
      <Order></Order>

      <TopNav />

      <LowerNav></LowerNav>

      <Hero></Hero>

      <Products></Products>
      <TopProducts></TopProducts>
      <Banner></Banner>
      <Subscribe></Subscribe>
      <Products></Products>
      <Testimonials />


      <Footer></Footer>















    </div>
  )
}