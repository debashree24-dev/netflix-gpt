import { Header } from "./Header";
import { useState,useRef } from 'react';
import { validateForm } from "../utils/validateForm";
import { createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile } from "firebase/auth";
import { auth } from "../utils/firebase";
import {useNavigate} from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';

const Login = () =>{
    const [isSignInForm, setIsSignInForm] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const email= useRef(null);
    const password= useRef(null);
    const name= useRef(null);

    const handleButtonClick = () => {
        const emailValue = email.current.value;
        const passwordValue = password.current.value;
        const nameValue = name?.current?.value;
        const errorMessage = validateForm(emailValue, passwordValue, nameValue);
        setErrorMessage(errorMessage);

        if (!isSignInForm) {
            createUserWithEmailAndPassword(auth, emailValue, passwordValue)
                .then((userCredential) => {
                    // Signed up 
                    const user = userCredential.user;
                    updateProfile(auth.currentUser, {
                        displayName: name.current.value, photoURL: "https://example.com/jane-q-user/profile.jpg"
                    }).then(() => {
                        const {uid,email,password,displayName} = auth.currentUser;
                     dispatch(addUser({uid:uid,email:email,password:password,displayName:displayName}));
                      navigate('/browse');
                    }).catch((error) => {
                     setErrorMessage(error.message);
                    });
                  
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrorMessage(errorCode + ": " + errorMessage);
                });

        }
        else {
            signInWithEmailAndPassword(auth, emailValue, passwordValue)
                .then((userCredential) => {
                    // Signed in 
                    const user = userCredential.user;
                  navigate('/browse');
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrorMessage(errorCode + ": " + errorMessage);
                });

        }

    }


    const toggleSignInForm = () => {
        setIsSignInForm(!isSignInForm);
    }
    return (
        <div>
            <Header />
            <div>
            <img src="https://assets.nflxext.com/ffe/siteui/vlv3/6d1954fc-5144-4cd2-81bf-c6cdbc54bd14/web/IN-en-20261214-TRIFECTA-perspective_428439c7-a472-4ba0-96de-88024ba4adf4_large.jpg" alt="Netflix Logo" />
            </div>

            <form onSubmit={(e) => e.preventDefault()}
                className="flex flex-col items-center justify-center gap-4 border border-red-300 p-8 rounded-lg shadow-md bg-black/50 w-2/4 m-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <h1 className="text-3xl font-bold text-white mb-4">{isSignInForm ? "Sign In" : "Sign Up"}</h1>
                {!isSignInForm && (
                    <input ref={name} type="text" placeholder="Name" className="bg-gray-800 text-white placeholder:text-gray-500 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                )}
                <input ref={email}
                    type="text" placeholder="Email or phone number" className="bg-gray-800 text-white placeholder:text-gray-500 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <input ref={password}
                    type="password" placeholder="Password" className="bg-gray-800 text-white placeholder:text-gray-500 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                {errorMessage && <p className="text-red-500">{errorMessage}</p>}

                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                    onClick={handleButtonClick}>{isSignInForm ? "Sign In" : "Sign Up"}</button>

                <p className="text-white cursor-pointer" onClick={toggleSignInForm}>
                    {isSignInForm ? "New to Netflix? Sign up now" : "Already have an account? Sign in"}

                </p>
            </form>
        </div>
    )
}

export default Login;