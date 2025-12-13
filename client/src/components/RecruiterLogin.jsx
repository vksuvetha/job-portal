<<<<<<< HEAD
<<<<<<< HEAD
import React,{use, useContext, useEffect, useState} from 'react'
import { assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import { toast } from 'react-toastify';

const RecruiterLogin = () => {
    const navigate = useNavigate()

    const [state,setState] = useState('Login')
    const [name,setName] =useState();
    const [password,setPassword] =useState();
    const [email,setEmail]=useState();

    const [image,setImage] = useState(false);

    const [isTextDataSubmited,setIsTextDataSubmited]=useState(false)

    const {setShowRecruiterLogin,backendUrl,setCompanyToken,setCompanyData}=useContext(AppContext)

    const onSubmitHandler = async (e) => {
=======
import React,{useState,useContext,useEffect} from 'react'
=======
import React,{use, useContext, useEffect, useState} from 'react'
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
import { assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import { toast } from 'react-toastify';

const RecruiterLogin = () => {
    const navigate = useNavigate()

    const [state,setState] = useState('Login')
    const [name,setName] =useState();
    const [password,setPassword] =useState();
    const [email,setEmail]=useState();

    const [image,setImage] = useState(false);

<<<<<<< HEAD
     const [isTextDataSubmited,setIsTextDataSubmited]=useState(false)
     const onSubmitHandler = async (e) => {
>>>>>>> 336f526 (First Commit)
=======
    const [isTextDataSubmited,setIsTextDataSubmited]=useState(false)

    const {setShowRecruiterLogin,backendUrl,setCompanyToken,setCompanyData}=useContext(AppContext)

    const onSubmitHandler = async (e) => {
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
        e.preventDefault()

        if(state=="Sign Up" && !isTextDataSubmited) {
           return setIsTextDataSubmited(true)
        }
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
        try {
            if(state ==="Login"){
                const{data} = await axios.post(backendUrl+'/api/company/login',{email,password})

                if (data.success) {
                  
                    setCompanyData(data.company);
                    setCompanyToken(data.token);
                    localStorage.setItem('companyToken',data.token);
                    setShowRecruiterLogin(false)
                    navigate('/dashboard')
                } else {
                    toast.error(data.message)
                }
            } else{
                const formData = new FormData()
                formData.append('name',name)
                formData.append('password',password)
                formData.append('email',email)
                formData.append('image',image)

                const {data} = await axios.post(backendUrl+'/api/company/register',formData)

                if(data.success){
                    setCompanyData(data.company);
                    setCompanyToken(data.token);
                    localStorage.setItem('companyToken',data.token);
                    setShowRecruiterLogin(false)
                    navigate('/dashboard')
                } else{
                    toast.error(data.message)
                }
            }

        } catch (error) {
            toast.error(error.message)
        }
<<<<<<< HEAD
=======
>>>>>>> 336f526 (First Commit)
=======
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
    }
    useEffect(()=>{
        document.body.style.overflow = 'hidden'

        return ()=>{
            document.body.style.overflow = 'unset'
        }
    },[])
<<<<<<< HEAD
<<<<<<< HEAD
  return (
    <div className='absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
      <form onSubmit={onSubmitHandler} className='relative bg-white p-10 rounded-xl text-slate-500'>
        <h1 className='text-center text-2xl text-neutral-700 font-medium'>Recruiter {state} </h1>
        <p className='text-sm'>Welcome back! Please sign in to continue</p>
        {state === "Sign Up" && isTextDataSubmited 
=======



  return (
    <div className='absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
        <form  onSubmit={onSubmitHandler} className='relative bg-white p-10 rounded-xl text-slate-500' action="">
            <h1 className='text-center text-2xl text-neutral-700 font-medium'>Recruiter {state}</h1>
            <p  className='text-sm'>Welcome back! please sign in to continue</p>
            {state === "Sign Up" && isTextDataSubmited 
>>>>>>> 336f526 (First Commit)
=======
  return (
    <div className='absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
      <form onSubmit={onSubmitHandler} className='relative bg-white p-10 rounded-xl text-slate-500'>
        <h1 className='text-center text-2xl text-neutral-700 font-medium'>Recruiter {state} </h1>
        <p className='text-sm'>Welcome back! Please sign in to continue</p>
        {state === "Sign Up" && isTextDataSubmited 
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
        ? <>
        <div className='flex-tems-center gap-4 my-10'>
            <label htmlFor="image">
                <img className='w-16 rounded-full' src={image?URL.createObjectURL(image):assets.upload_area} alt=""/>
                 <input onChange={e=>setImage(e.target.files[0])} type="file" id='image' hidden/>
            </label>
            <p>Upload company Logo</p>
        </div>
        
        
        </>
<<<<<<< HEAD
<<<<<<< HEAD
        :        <>
            {state !== 'Login' && (
                <div className='border px-4 py-2 flex items-center gap-2 rounded full mt-5'>
            <img src={assets.person_icon} alt="" />
            <input className='outline-none text-sm' onChange={e=>setName(e.target.value)} value={name} type="text" placeholder='Company Name' required/>
        </div>
            )}
=======
        :   <>
             {state !== 'Login' && (
        
            <div className='border px-4 py-2 flex items-center gap-2 rounded full mt-5'>
            <img src={assets.person_icon} alt="" />
            <input className='outline-none text-sm' onChange={e=>setName(e.target.value)} value={name} type="text" placeholder='Company Name' required/>
        </div>
             )}
        
>>>>>>> 336f526 (First Commit)
=======
        :        <>
            {state !== 'Login' && (
                <div className='border px-4 py-2 flex items-center gap-2 rounded full mt-5'>
            <img src={assets.person_icon} alt="" />
            <input className='outline-none text-sm' onChange={e=>setName(e.target.value)} value={name} type="text" placeholder='Company Name' required/>
        </div>
            )}
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
        <div className='border px-4 py-2 flex items-center gap-2 rounded full mt-5'>
            <img src={assets.email_icon} alt="" />
            <input className='outline-none text-sm' onChange={e=>setEmail(e.target.value)} value={email} type="email" placeholder='Email Id' required/>
        </div>

        <div className='border px-4 py-2 flex items-center gap-2 rounded full mt-5'>
            <img src={assets.lock_icon} alt="" />
            <input  className='outline-none text-sm' onChange={e=>setPassword(e.target.value)} value={password} type="password" placeholder='Password' required/>
        </div>
        </>
        }
<<<<<<< HEAD
<<<<<<< HEAD

        {state==="Login" && <p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot Password</p>}
        <button type='submit' className='bg-blue-600 w-full text-white mt-2 py-2 rounded-full'>
            {state === 'Login' ? 'login' : isTextDataSubmited ? 'create account' :'next'}
=======
        {state==="Login" && <p className='text-sm text-blue-600 mt-4 cursor-pointer'>Forgot Password</p>}

        
        <button type="submit" className='bg-blue-600 w-full text-white py-2 rounded-full'>
            {state === 'Login'? 'login':isTextDataSubmited ? 'create account' :'next'}
>>>>>>> 336f526 (First Commit)
=======

        {state==="Login" && <p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot Password</p>}
        <button type='submit' className='bg-blue-600 w-full text-white mt-2 py-2 rounded-full'>
            {state === 'Login' ? 'login' : isTextDataSubmited ? 'create account' :'next'}
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
        </button>
        {
            state==='Login'
            ? <p className ='mt-5 text-center'>Don't have an account ? <span className='text-blue-600 cursor-pointer' onClick={()=>setState("Sign Up")}>Sign Up</span></p>
            : <p className ='mt-5 text-center'>Already have an account? <span className='text-blue-600 cursor-pointer' onClick={()=>setState("Login")}>Login</span></p>
        }
        <img onClick={e=>setShowRecruiterLogin(false)} className='absolute top-5 right-5 cursor-pointer' src={assets.cross_icon}/>
<<<<<<< HEAD
<<<<<<< HEAD
      </form>
=======

       
        </form>
>>>>>>> 336f526 (First Commit)
=======
      </form>
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
    </div>
  )
}

export default RecruiterLogin