<<<<<<< HEAD
<<<<<<< HEAD
import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Applications from './pages/Applications'
import ApplyJob from './pages/ApplyJob'
import RecruiterLogin from './components/RecruiterLogin'
import { AppContext } from './context/AppContext'
import Dashboard from './pages/Dashboard'
import ManageJobs from './pages/ManageJobs'
import AddJob from './pages/AddJob'
import ViewApplications from './pages/ViewApplications'
import 'quill/dist/quill.snow.css'
import { ToastContainer, toast } from 'react-toastify';
  
const App = () => {

  const {showRecruiterLogin,companyToken} = useContext(AppContext)

  return (
    <div>
      {showRecruiterLogin && <RecruiterLogin />}
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/apply-job/:id' element={<ApplyJob />} />
        <Route path='/applications' element={<Applications />} />
        <Route path='/dashboard' element={<Dashboard/>}>
        {
        companyToken ? <>        
        <Route path='add-job' element={<AddJob />} />
        <Route path='manage-jobs' element={<ManageJobs />} />
        <Route path='view-applications' element={<ViewApplications />}/>
        </>: null
        }
        
        </Route>
=======
import React,{useContext} from 'react'
import {Route,Routes} from 'react-router-dom'
=======
import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
import Home from './pages/Home'
import Applications from './pages/Applications'
import ApplyJob from './pages/ApplyJob'
import RecruiterLogin from './components/RecruiterLogin'
import { AppContext } from './context/AppContext'
import Dashboard from './pages/Dashboard'
import ManageJobs from './pages/ManageJobs'
import AddJob from './pages/AddJob'
import ViewApplications from './pages/ViewApplications'
import 'quill/dist/quill.snow.css'
import { ToastContainer, toast } from 'react-toastify';
  
const App = () => {

  const {showRecruiterLogin,companyToken} = useContext(AppContext)

  return (
    <div>
      {showRecruiterLogin && <RecruiterLogin />}
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/apply-job/:id' element={<ApplyJob />} />
        <Route path='/applications' element={<Applications />} />
        <Route path='/dashboard' element={<Dashboard/>}>
        {
        companyToken ? <>        
        <Route path='add-job' element={<AddJob />} />
        <Route path='manage-jobs' element={<ManageJobs />} />
        <Route path='view-applications' element={<ViewApplications />}/>
        </>: null
        }
        
        </Route>
<<<<<<< HEAD

>>>>>>> 336f526 (First Commit)
=======
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
      </Routes>
    </div>
  )
}

export default App