// ---------- mui imports ----------
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
// ---------- mui imports ----------

// ------------- React Imports -------------
import { useEffect, useState } from 'react';
// ------------- React Imports -------------

// ---------------- External Imports ----------------
import { useTranslation } from 'react-i18next';
import axios from 'axios'
import moment from "moment"
import "moment/dist/locale/ar"
// ---------------- External Imports ----------------



export default function CardWether () {

    // ------------- use hooks -------------
    const [lang, setLang] = useState(false)
    const [dir, setDir] = useState('rtl')
    const { t, i18n } = useTranslation('');  
    
    const [temp, setTemp] = useState({
        number: 0,
        min: '',
        max: '',
        Description: '',
        icon: ''
    })
    
    const [Time, settime] = useState('')
    
    
    // ------------- use hooks -------------

    
    function handleChangeLanguage() {
        if(lang === false) {
            setLang(true)
            setDir('rtl')
            i18n.changeLanguage("ar")
            moment.locale('ar');
        } else{
            setLang(false)
            i18n.changeLanguage("en")
            setDir('ltr')
            moment.locale('en');
            
        }
        settime(moment().format('MMMM  Do / YYYY  ,    h:mm a'))
    }
    
    

    
    
    useEffect(() => {
        

        
        // --------- DATE TIME ---------
        settime(moment().format('MMMM  Do / YYYY  ,    h:mm a'))
        // --------- DATE TIME ---------


        let cancel  = null
        
        // ------------------- API REQUEST WITH AXIOS -------------------
        axios.get('https://api.openweathermap.org/data/2.5/weather?lat=21.5428&lon=39.1728&appid=1d16a13c33dce6c16cc9af93aaf16537',
            {
                cancelToken: new axios.CancelToken((c) => {
                    cancel = c
                })
            }
        ).then(
            (resolve) => {

                const tempResolve = Math.round(resolve.data.main.temp - 272.15)
                const min = Math.round(resolve.data.main.temp_min - 272.15) 
                const max = Math.round(resolve.data.main.temp_max - 272.15) 
                const Description = resolve.data.weather[0].description
                const icon = resolve.data.weather[0].icon

                setTemp({number: tempResolve, min: min, max: max, Description: Description, icon: icon})

            }
        ).catch((reject) => {
            console.log(Error(reject))
        })


        return () => {
            cancel()
        }

    }, [])


        // ------------------- API REQUEST WITH AXIOS -------------------



    return (
    <div style={{width: '100%', display: 'flex', flexDirection: 'column'}} dir={dir}>

        <div style={{ backgroundColor: '#006dac', height: 'fit-content', borderRadius: '10PX', padding: '15px', color: 'white', boxShadow: '0 4px 30px 1px rgba(0,0,0,0.4)'}}>

            {/* --------- content --------- */}
                <div>
                    {/* ------------ CITY AND TIME ----------- */}
                        <div style={{display: 'flex', alignItems: 'flex-end' , justifyContent: 'space-around'}}>

                            <Typography sx={{margin: '0 0 10px 0'}} fontWeight={'300'} variant="h2" >
                                {t("jeddah")} 
                            </Typography>

                            <Typography margin={'10px '} fontWeight={'300'} fontSize={'15px'} >
                                {Time}
                            
                            </Typography>
                        </div>

                    {/* ------------ CITY AND TIME ----------- */}

                    <hr />

                   {/* ---------------- DEGREE AND DESCRIPTION ---------------- */}

                        <div>
                                {/* ------- wehter Data ------- */}
                            <div style={{display: 'flex', justifyContent: 'space-around'}}>
                                <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                                    
                                    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                                        <Typography sx={{margin: '0 0 10px 0'}} fontWeight={'300'} variant="h2" >
                                            {temp.number + '°'}
                                        </Typography>
                                        <img src= {`https://openweathermap.org/payload/api/media/file/${temp.icon}.png`} alt="" />


                                    </div>

                                    <Typography sx={{margin: '0 0 10px 0'}} fontWeight={'300'} variant="h5" >
                                        {t(temp.Description)}
                                    </Typography>

                                    <div style={{display: 'flex', gap: '10px'}}>
                                        <Typography sx={{margin: '0 0 10px 0'}} fontWeight={'300'} variant="h6" >
                                            {t("min")} : {temp.max}
                                        </Typography>
                                            |
                                        <Typography sx={{margin: '0 0 10px 0'}} fontWeight={'300'} variant="h6" >
                                            {t("max")} : {temp.max}
                                        </Typography>
                                    </div>


                                </div>
                                    <CloudIcon sx={{fontSize: '200px'}}/>
                            </div>
                                {/* ------- wehter Data ------- */}
                            
                        </div>
                
                   {/* ---------------- DEGREE AND DESCRIPTION ---------------- */}
                </div>
            {/* --------- content --------- */}
        </div>

        <Button onClick={handleChangeLanguage} sx={{alignSelf: 'flex-end', marginTop: '10px', fontWeight: '400', color: 'white'}} variant="text">{lang ? "انكليزي" : "Arbic"}</Button>
    </div>

    )
}