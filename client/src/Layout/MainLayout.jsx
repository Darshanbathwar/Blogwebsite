import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div className='w-full mt-6 h-16 md:h-20 flex flex-col justify-between'>
      <Navbar />
      <Outlet />
    </div>
  )
}

export default MainLayout
