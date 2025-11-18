import React from 'react'
import Header from '../Comman/Header'
import Footer from '../Comman/Footer'
import { Outlet } from 'react-router-dom'
function Userlayout() {
  return (
    <>
      <Header />
      {/* main contant */}
      <main>
      <Outlet />
      </main>
      <Footer />


    </>
  )
}

export default Userlayout