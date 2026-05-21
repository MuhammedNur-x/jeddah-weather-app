export default function LangClickReducer(state , action) {
    return (
    switch(action.type) {
        case 'langClick': {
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
        break;

        default: {
            console.log(Error(action.type))
        }
    }


    )
}