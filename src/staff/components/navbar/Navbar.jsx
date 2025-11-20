import React, { useEffect, useState } from 'react'
import Style from './navbar.module.css'
import { Avatar, Box, Card, Popover } from '@mui/material'

import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { getstaffprofile } from '../../../service/staffService';
import { useNavigate } from 'react-router-dom';

const Staffnavbar = () => {
  const [anchorEl, setAnchorEl] = useState(null)
  const [theam, setTheam] = useState(true)
  const [first, setfirst] = useState()
  const [second, setsecond] = useState()
  const [staff, setStaff] = useState()
  const navi = useNavigate()

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const handleLogout = () => {
    sessionStorage.removeItem('sid')
    navi('/')
  }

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
  return (
    <div>
      <Card elevation={4} className={Style.navbar}>
        <Box className={Style.navicons}>
          <Box><MenuIcon /></Box>
        </Box>
        <Box className={Style.navicons}>
          <Box>
            <Avatar className={Style.pointericon} onClick={handleClick} sx={{
              width: 44, height: 44, bgcolor: '#0b7f34ff',
              color: '#a9ffa3ff',
              cursor: 'pointer'
            }}>{first}{second}</Avatar>
            <Popover
              id={id}
              open={open}
              anchorEl={anchorEl}
              onClose={() => setAnchorEl(false)}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left'
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
            >
              <Card className={Style.logout} onClick={handleLogout}>Logout <LogoutIcon /></Card>
            </Popover>
          </Box>
        </Box>
      </Card>
    </div>
  )
}

export default Staffnavbar