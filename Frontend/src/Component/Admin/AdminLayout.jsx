import React, { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import Adminsidebar from './Adminsidebar';
import { Outlet } from 'react-router-dom';
import Adminhomepage from '../../Pages/Adminhomepage';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const togglesidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className='min-h-screen flex flex-col md:flex-row relative'>
      {/* Mobile Toggle Btn */}
      <div className='flex md:hidden p-4 bg-black text-white z-20'>
        <button onClick={togglesidebar}>
          <FaBars size={24} />
        </button>
        <h1 className='ml-4 text-xl font-medium'>Admin Dashboard</h1>
      </div>

      {/* Overlay for Mobile Sidebar */}
      {isSidebarOpen && (
        <div
          className='fixed inset-0 z-10 bg-black bg-opacity-50 md:hidden'
          onClick={togglesidebar}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`bg-gray-900 w-64 min-h-screen text-white absolute md:relative transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-300 md:translate-x-0 md:static md:block z-20`}
      >
        <Adminsidebar />
      </div>

      {/* Content Area */}
      <div className='flex-grow p-6 overflow-auto'>
       <Outlet />
       <Adminhomepage />
      </div>
    </div>
  );
};

export default AdminLayout;
