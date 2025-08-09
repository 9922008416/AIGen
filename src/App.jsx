import React from 'react'
import {Route , Routes} from 'react-router-dom'
import Home from './pages/Home'
import WriteAritcle from './pages/WriteAritcle'
import Dashboard from './pages/Dashboard'
import VideoGen from './pages/VideoGen'
import RemoveObject from './pages/RemoveObjects'
import RemoveBackground from './pages/RemoveBackground'
import Layout from './pages/Layout'
import GenerateImages from './pages/GenerateImages'
import Community from './pages/Community'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/ai' element={<Layout />} >
            <Route index element={<Dashboard/>}/>
            <Route path='Write-article' element={<WriteAritcle/>} />
            <Route path='Dashboard' element={<Dashboard/>} />
            <Route path='VideoGen' element={<VideoGen/>} />
            <Route path='Removeobject' element={<RemoveObject/>} />
            <Route path='Removebackground' element={<RemoveBackground/>} />
            <Route path='community' element={<Community/>} />
            <Route path='Generateimages' element={<GenerateImages/>} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
