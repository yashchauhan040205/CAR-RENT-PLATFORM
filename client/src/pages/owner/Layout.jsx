import React from 'react'
import NavbarOwner from '../../components/owner/NavbarOwner'
import Sidebar from '../../components/owner/Sidebar.jsx'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className="flex flex-col h-screen">
      <NavbarOwner />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar className="w-64 bg-white border-r" />  {/* 64 = 16rem */}
        <main className="flex-1 p-4 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
