import React from 'react'
import Counter from './components/Counter'
import studentManager from './components/studentManager'
import RandomList from './components/Random'
import Theme from './components/Theme'
import ViewMode from './components/viewMode'
import SideMenu from './components/SideMenu'
// App.tsx
import LanguageSwitcher from './components/languageSwitcher'
import UserList from './components/userList'
import Home from './components/Home'
import Login from './components/Login'
export default function App() {
  return (
    <div>
      App
      <Counter/>
      <RandomList/>
      <Theme/>
      <ViewMode/>
      <SideMenu/>
      <LanguageSwitcher/>
      <UserList/>
      <Home/>
      <Login/>
    </div>
  )
}

