import './App.css'
import Container from '@mui/material/Container';
import CardWether from './project/CardWether';
import { createTheme , ThemeProvider } from '@mui/material/styles';

function App() {


  const them = createTheme({
    typography: {
      fontFamily: 'Cairo',
    }
  })


  return (

    <Container sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', direction: 'rtl'}} maxWidth="sm" >
    <ThemeProvider theme={them}>
      <CardWether/>
    </ThemeProvider>
    
    </Container>
  )
}

export default App
