import React, { useEffect, useState } from 'react'
import Style from './Sidebar.module.css'
import { Link, useLocation } from 'react-router-dom'
import { MdDashboard } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import { getAdmin } from '../../../service/adminService';
import { Avatar, Box, Card, Divider, Typography } from '@mui/material';
import logo from '../../../assets/l1.png'
const Sidebar = () => {
  const [admindetails, setadmindetails] = useState();
  const location = useLocation();
  const [first, setfirst] = useState()
  const [second, setsecond] = useState()

  const getAdminDetails = async () => {
    let admin = await getAdmin();
    setadmindetails(admin[0]['admin_name'])
    const names = admin[0]['admin_name'].split(' ');
    setfirst(names[0][0]);
    (names.length > 1 ? setsecond(names[1][0]) : setsecond(''))
  }

  useEffect(() => {
    getAdminDetails()
  }, [])
  return (
    <Card elevation={6} className={Style.sidebar}>
      <Card elevation={0} className={Style.sheading}><img src={logo} alt="" /></Card>
      <Divider />
      <Card className={Style.loggedadmin} elevation={0}>
        <Box className={Style.details}>
          <Avatar className={Style.pointericon} sx={{
            width: 40, height: 40, bgcolor: '#0b7f34ff',
            color: '#a9ffa3ff',
            cursor: 'pointer'
          }}>{first}{second}</Avatar>
          <Box>
            <Typography className={Style.name}>{admindetails}</Typography>
            <Typography className={Style.desc}>Admin</Typography>
          </Box>
        </Box>
      </Card>
      <Divider />
      <Typography className={Style.subheading}>Main</Typography>
      <Divider />
      <Link className={Style.links} to={'/Admin/'}><Card className={`${location.pathname == '/Admin/' ? Style.active : ''} ${Style.link}`} elevation={0}><MdDashboard /> Dashboard</Card></Link>
      <Divider />
      <Typography className={Style.subheading}>Sub Details</Typography>
      <Divider />
      <Link className={Style.links} to={'/Admin/Staff/'}><Card elevation={0} className={`${location.pathname == '/Admin/Staff/' ? Style.active : ''} ${Style.link}`}><FiUsers /> Staff</Card></Link>
      <Divider />
    </Card>
  )
}

export default Sidebar