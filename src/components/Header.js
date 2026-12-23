import { useNavigate } from 'react-router-dom';
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useSelector } from 'react-redux';
import {useEffect} from 'react';
import { onAuthStateChanged } from "firebase/auth";
import { useDispatch } from 'react-redux';
import { addUser, removeUser } from '../utils/userSlice';
import { image } from '../utils/constant';

export const Header = () => {
  const navigate = useNavigate();
  const storeUser = useSelector((store) => store.user);
const dispatch = useDispatch();

    useEffect(()=>{
   const unsubscribe = onAuthStateChanged(auth, (user) => {
  if (user) {
    const {uid,email,password,displayName} = user;
    dispatch(addUser({uid:uid,email:email,password:password,displayName:displayName}));
     navigate('/browse');
  } else {
   dispatch(removeUser());
    navigate('/');
  }
});

// unsubscribe from the listener when the component unmounts
return () => unsubscribe();
  },[])

  const handleSignOut = () =>{
   signOut(auth).then(() => {
}).catch((error) => {
  // An error happened.
});

  }

  return (
    <div className="absolute flex justify-between w-full items-center">
      <img className="w-40 h-12 m-4"
        src={image.header_logo} alt="Netflix Logo" />
        <div className="flex items-center">
          {storeUser && (
            <>
          <img src={image.login_bg}
            alt="user icon"
            className="w-8 h-8 m-4" />
          <button className="text-blue-500 hover:text-gray-300" onClick={handleSignOut}>Sign Out</button>
            </>
          )}
        </div>

    </div>
  )
}
