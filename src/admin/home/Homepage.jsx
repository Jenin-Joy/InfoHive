import React from 'react'
import Sidebar from '../components/sidebar/Sidebar'
import Adminroutes from '../../routes/Adminroutes'
import Style from './homepage.module.css'
import AdminNavbar from '../components/navbar/Navbar'
import useTheme from '../../hooks/useTheme'

const AdminHome = () => {
  const [theme, setTheme] = useTheme();

  const toggleTheme = () =>{
    setTheme(theme === "light" ? "dark" : "light")
    
  };

  return (
    <div className={Style.homepage}>
      <Sidebar />
      <div className={Style.homeContainer}>
        <AdminNavbar theme={theme} toggleTheme={toggleTheme} />
      <Adminroutes />
      </div>
    </div>
  )
}

export default AdminHome