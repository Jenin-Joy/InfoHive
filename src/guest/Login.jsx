import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Style from './login.module.css'
import { supabase } from '../global/supabase'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Logo from '../assets/l1.png'
import Pythonimg from '../assets/python.png'
import Aiimg from '../assets/ai.png'
import WavingHandIcon from '@mui/icons-material/WavingHand';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Grow from '@mui/material/Grow';
const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()
    const [snackbarmsg, setSnackbarmsg] = useState(false)
    const [alertmsg, setAlertmsg] = useState()
    const [msgfadecheck, setMsgfadecheck] = useState(true)
    const [contentfadecheck, setContentfadecheck] = useState(false)
    const [hailottie, sethailottie] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setMsgfadecheck(false)
            setContentfadecheck(true)
            sethailottie(false)
        }, 5000)
        return () => clearTimeout(timer);
    }, [hailottie])

    async function fetchUsers() {
        if (!email || !password) {
            setSnackbarmsg(true)
            setAlertmsg('Enter Email and Password.')
            return
        }

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        })
        if (error) {
            setSnackbarmsg(true)
            setAlertmsg("Invalid Email or Password")
            return
        }

        const { data: admindata, error: adminerror } = await supabase
            .from('tbl_admin')
            .select().eq('id', data.user['id'])

        const { data: staffdata, error: stafferror } = await supabase
            .from('tbl_staff')
            .select().eq('id', data.user['id'])

        if (admindata.length > 0) {
            sessionStorage.setItem("aid", data.user['id'])
            navigate('/Admin/')
        }
        else if (staffdata.length > 0) {
            sessionStorage.setItem("sid", data.user['id'])
            navigate('/Staff/')
        }
        else {
            setAlertmsg("Invalid Email or Password")
        }
    }
    return (
        <div className={Style.login_containers}>
            <div className={Style.div1}></div>
            <div className={Style.div2}></div>
            <div className={Style.div3}></div>
            <div className={Style.div4}></div>
            <div className={Style.div5}></div>
            <div className={Style.div6}></div>
            <div className={Style.div7}></div>
            <div className={Style.div8}></div>
            <Snackbar
                open={snackbarmsg}
                autoHideDuration={5000}
                onClose={() => setSnackbarmsg(false)}
            >
                <Alert variant="filled" severity="error">
                    {alertmsg}
                </Alert>
            </Snackbar>
            <div className={Style.logo}>
                <img src={Logo} alt="" />
            </div>
            <Grow in={msgfadecheck}><div className={Style.welcomeContainer}>
                <img src={Logo} alt="" />
                <h3>
                    Welcome to
                </h3>
                <h1>Progressive Software Solution & Training</h1>
                <p>Sign in to continue.</p>
            </div>

            </Grow >
            <Grow in={contentfadecheck}>
                <div className={Style.mainContent}>
                    <div className={Style.card}>
                        <div className={Style.login_table}>
                            <div className={Style.thead}>
                                Welcome Back <span><WavingHandIcon onClick={() => { sethailottie(true) }} className={Style.hand} /></span>
                            </div>
                            <table>
                                <tbody>
                                    <tr>
                                        <td><TextField id="email" label="Email" variant="outlined" onChange={e => setEmail(e.target.value)} /></td>
                                    </tr>
                                    <tr>
                                        <td><TextField id="password" type='password' label="Password" variant="outlined" onChange={e => setPassword(e.target.value)} /></td>
                                    </tr>
                                    <tr>
                                        <td colSpan={2} align='center'><Button variant="outlined" onClick={fetchUsers}>Login</Button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className={Style.icons}>
                        <div className={Style.imgicon}><img className={`${Style.aiimg}`} src={Aiimg} alt="" /></div>
                        <div className={`${Style.ico}`}><lottie-player src="https://lottie.host/e65873bd-36e5-439b-bc05-3d3563294237/si5ro9Sj1R.json" background="transparent" speed="1" loop autoplay class="floating"></lottie-player></div>
                        <div className={`${Style.ico}`}><lottie-player src="https://lottie.host/a6e6dfd9-a061-4f1d-9ea1-f6eb3ff30d60/InZHaPgbI0.json" background="transparent" speed="1" loop autoplay class="floating"></lottie-player></div>
                        <div className={`${Style.ico}`}><lottie-player src="https://lottie.host/6e89930f-6ba5-4391-aaee-d6c26ae60e33/JOCiSTFeDM.json" background="transparent" speed="1" loop autoplay class="floating"></lottie-player></div>
                        <div className={`${Style.ico}`}><lottie-player src="https://lottie.host/2bd2df6b-757d-4f2e-bbbd-0cc29f6f154c/l5Qcy1sk98.json" background="transparent" speed="1" loop autoplay class="floating"></lottie-player></div>
                        <div className={`${Style.ico}`}><lottie-player src="https://lottie.host/02aa1a5b-8a1e-49a8-9c9c-d8bad8859ec5/DOFJ0lQpVD.json" background="transparent" speed="1" loop autoplay class="floating"></lottie-player></div>
                        <div className={`${Style.ico}`}><lottie-player src="https://lottie.host/23ee1402-f03c-4fe4-978b-8e0aeca787d6/Q8UVnk7Ugm.json" background="transparent" speed="1" loop autoplay class="floating"></lottie-player></div>
                        <div className={Style.imgicon} ><img src={Pythonimg} alt="" className={`${Style.pythonimg}`} /></div>
                    </div>
                    <Grow in={hailottie}>
                        <div className={Style.haiicon}>
                            <lottie-player src="https://lottie.host/510757cf-5db6-48ea-81d3-f3e363209e6c/3j9xtiS1Xv.json" background="transparent" speed="1" loop autoplay class="floating"></lottie-player>
                        </div>
                    </Grow>
                </div>
            </Grow >
        </div>
    )
}

export default Login