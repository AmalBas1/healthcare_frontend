import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

function MainLayout({ children}) {
  return (
    <div className="main-layout">
      <Sidebar />
      <div className="content-area">
        <Header />
        <main>{children}</main>
      </div>
    </div>
  )
}

export default MainLayout
