import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import './MainLayout.css';

function MainLayout({ children, title }) { 
  return (
    <div className="main-layout">
      <Sidebar />
      <div className="content-area">
        <Header title={title} /> 
        <main className="content-main">{children}</main>
      </div>
    </div>
  );
}

export default MainLayout
