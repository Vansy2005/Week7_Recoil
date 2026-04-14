import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { atom, useRecoilState, useRecoilValue } from 'recoil'
import countstate from './components/countstate'
import themeState from './components/themeState'
import ThemeToggle from './components/themeToggle'
import atomUser from './components/atomUser'
import Login from './components/Login'
import UserInfo from './components/UserInfo'

function App() {
  const [count, setcount] = useRecoilState(countstate)
  const theme = useRecoilValue(themeState);
  const user=useRecoilValue(atomUser)
  return (
    <div>
      <h1>Auth Demo</h1>

      {!user && <Login />}
      <UserInfo />
    </div>

    // <div className={theme}>
    //   {/* <button onClick={()=>{setcount(count+1)}}>+</button>
    //  <button  onClick={()=>{setcount(count-1)}}>-</button>
    //  <h1>Count {count}</h1> */}
    //   // <ThemeToggle />

    
  )
}

export default App
