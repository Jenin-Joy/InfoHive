import React from 'react'
import Sidebar from '../components/sidebar/Sidebar'
import Navbar from '../components/navbar/Navbar'
import Staffroutes from '../../routes/Staffroutes'
import Style from './homepage.module.css'
import Staffnavbar from '../components/navbar/Navbar'

const Homepage = () => {
  return (
    <div className={Style.homepage}>
      <Sidebar />
      <div className={Style.homeContainer}>
        <Staffnavbar />
      <Staffroutes />
      </div>
    </div>
  )
}

export default Homepage