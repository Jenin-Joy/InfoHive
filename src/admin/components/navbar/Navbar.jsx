import React, { useEffect, useState } from 'react'
import Style from './Navbar.module.css'
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useNavigate } from 'react-router-dom';
import { Avatar, Box, Card, Popover, Popper, ThemeProvider } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import LogoutIcon from '@mui/icons-material/Logout';
import { getAdmin } from '../../../service/adminService';

const AdminNavbar = ({ theme, toggleTheme }) => {
  const [anchorEl, setAnchorEl] = useState(null)
  const [first, setfirst] = useState()
  const [second, setsecond] = useState()
  const [admindetails, setadmindetails] = useState();
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
  const navi = useNavigate()
  const handleLogout = () => {
    sessionStorage.removeItem('aid')
    navi('/')
  }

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
    <div>
      <Card elevation={4} className={Style.navbar}>
        <Box className={Style.navicons}>
          <Box><MenuIcon /></Box>
        </Box>
        <Box className={Style.navicons}>
          <Box>
            <Avatar className={Style.pointericon} onClick={handleClick} sx={{
              width: 40, height: 40, bgcolor: '#0b7f34ff',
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

export default AdminNavbar