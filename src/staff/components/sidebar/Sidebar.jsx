import React, { useEffect, useState } from 'react'
import Style from './Sidebar.module.css'
import { MdDashboard } from "react-icons/md";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AiOutlineLogout } from "react-icons/ai";
import { Avatar, Box, Card, Divider, Typography } from '@mui/material';
import logo from '../../../assets/l1.png'
import { getstaffprofile } from '../../../service/staffService';

const Sidebar = () => {
  const navi = useNavigate()
  const location = useLocation();
  const [staff, setStaff] = useState()
  const [first, setfirst] = useState()
  const [second, setsecond] = useState()

  useEffect(() => {
    fetchstaffdetails()
  }, [])

  const fetchstaffdetails = async () => {
    let staffname = await getstaffprofile()
    setStaff(staffname[0]['staff_name'])
    const names = staffname[0]['staff_name'].split(' ');
    setfirst(names[0][0]);
    (names.length > 1 ? setsecond(names[1][0]) : setsecond(''))
  }

  const handleLogout = () => {
    sessionStorage.removeItem('sid')
    navi('/')
  }
  return (
    <Card elevation={6} className={Style.sidebar}>
      <Card elevation={0} className={Style.sheading}><img src={logo} alt="" /></Card>
      <Divider />
      <Card className={Style.loggedadmin} elevation={0}>
        <Box className={Style.details}>
          <Avatar onClick={() => setshow(true)} sx={{
            width: 44, height: 44, bgcolor: '#0b7f34ff',
              color: '#a9ffa3ff',
            cursor: 'pointer'
          }}>{first}{second}</Avatar>
          <Box>
            <Typography className={Style.name}>{staff}</Typography>
            <Typography className={Style.desc}>Staff</Typography>
          </Box>
        </Box>
      </Card>
      <Divider />
      <Typography className={Style.subheading}>Main</Typography>
      <Divider />
      <Link className={Style.links} to={'/Staff/'}><Card className={`${location.pathname == '/Staff/' ? Style.active : ''} ${Style.link}`} elevation={0}><MdDashboard /> Dashboard</Card></Link>
      <Divider />
      {/* <Typography className={Style.subheading}>Sub</Typography>
      <Divider />
      <Link className={Style.links} to={'/Admin/Staff/'}><Card elevation={0} className={`${Style.link}`} onClick={() => handleLogout()}><AiOutlineLogout /> Logout</Card></Link>
      <Divider /> */}
    </Card>
  )
}

export default Sidebar