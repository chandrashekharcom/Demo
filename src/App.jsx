import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Databinding from './components/Databinding.jsx'
import Search from './components/Search.jsx'
import Layout from './components/Layout.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
   <>
    {/* <Databinding />
    <Search /> */}
    <Layout />
   </>
  )
}

export default App
