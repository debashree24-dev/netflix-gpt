import Login from './Login';
import Browse from './Browse';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import {auth} from '../utils/firebase';
import {useEffect} from 'react';
import { onAuthStateChanged } from "firebase/auth";
import { useDispatch } from 'react-redux';
import { addUser, removeUser } from '../utils/userSlice';


const Body = () => {
const dispatch = useDispatch();

  const router = createBrowserRouter([
    {path:"/", element:<Login/>},
    {path:"/browse", element:<Browse/>}
  ]);

  useEffect(()=>{
   onAuthStateChanged(auth, (user) => {
  if (user) {
    const {uid,email,password,displayName} = user;
    dispatch(addUser({uid:uid,email:email,password:password,displayName:displayName}));
  } else {
   dispatch(removeUser());
  }
});

  },[])
  return (
    <RouterProvider router={router}/>
  )
}

export default Body

