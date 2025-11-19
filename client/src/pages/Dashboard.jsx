import React from 'react'
import { Outlet } from 'react-router-dom'
import {assets} from '../assets/assets'
import {useNavigate} from 'react-router-dom';
import { NavLink } from 'react-router-dom';


const Dashboard = () => {
    const navigate = useNavigate(); 
  return (
   
    <div className='min-h-screen'>
       
        {/* navbar recruiter panel*/}
        <div className='shadow py-4'>
            <div className='flex justify-between items-center px-5'>
                <img onClick={e=>navigate('/')} className='max-sm:w-32 cursor-pointer' src={assets.logo} alt="" />
                <div className='flex items-center gap-3'>
                    <p className='max-sm:hidden'>Welcome, Recruiter</p>
                    <div className='relative group'>
                        
                        <img className='w-8 border rounded-full' src={assets.company_icon} alt="" />
                        <div className='absolute bg-white right-0 top-10 z-10 hidden group-hover:block text-black rounded pt-12'>
                            <ul className='list-none m-0 bg-white rounded-md border text-sm'>
                                <li className='py-1 px-4 cursor-pointer pr-10'>Logout</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className='flex items-start'>
            { /* left sidebar */}
            <div className='inline-block min-h-screen border-r-2'>
                
                <ul className='flex flex-col text-gray-800 gap-4 pt-5'>
                    <NavLink className={({isActive})=> `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && 'bg-blue-700 border-r-4 border-blue-500'}`} to={'/dashboard/add-job'}>
                       <img className='min-w-4' src={assets.add_icon} alt="" />
                       <p className='max-sm:hidden'>Add Job</p>
                    </NavLink>

                    <NavLink className={({isActive})=> `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && 'bg-blue-700 border-r-4 border-blue-500'}`} to={'/dashboard/manage-jobs'}>
                       <img className='min-w-4' src={assets.home_icon} alt="" />
                       <p className='max-sm:hidden'> Manage Application</p>
                    </NavLink>

                    <NavLink className={({isActive})=> `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && 'bg-blue-700 border-r-4 border-blue-500'}`} to={'/dashboard/view-applications'}>
                       <img className='min-w-4' src={assets.person_tick_icon} alt="" />
                       <p className='max-sm:hidden'>View Application</p>
                    </NavLink>
                </ul>
            </div>
            <div>
                <Outlet />
            </div>
          
        </div>
       



        
    </div>
  )
}

export default Dashboard