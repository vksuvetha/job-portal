import { createContext,useState,useEffect} from "react";
//import axios from "axios";
//import { toast } from "react-toastify";
//import { useAuth, useUser } from "@clerk/clerk-react";
import { jobsData } from "../assets/assets";
//import { assets, JobCategories, JobLocations} from '../assets/assets';

export const AppContext = createContext()

export const AppContextProvider =(props)=>{
     const [searchFilter,setSearchFilter]=useState({
        title:'',
        location:''
    })
  const [isSearched,setIsSearched]=useState(false)
  const [jobs,setJobs]= useState([])
   const[showRecruiterLogin,setShowRecruiterLogin]= useState(false)
  //function to fetch jobs
  const fetchJobs = async () => {
      setJobs(jobsData)
  }
  useEffect(()=>{
    fetchJobs()
  },[])

const value={
    setSearchFilter,searchFilter,
    isSearched,setIsSearched,
    jobs,setJobs,
    showRecruiterLogin,setShowRecruiterLogin
}
 return (<AppContext.Provider value ={value}>
        {props.children}
    </AppContext.Provider>)
}