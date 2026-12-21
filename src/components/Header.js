import { useNavigate } from 'react-router-dom';
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useSelector } from 'react-redux';

export const Header = () => {
  const navigate = useNavigate();
  const storeUser = useSelector((store) => store.user);
  const handleSignOut = () =>{
   signOut(auth).then(() => {
 navigate('/');
}).catch((error) => {
  // An error happened.
});

  }

  return (
    <div className="absolute flex justify-between w-full items-center">
      <img className="w-40 h-12 m-4"
        src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg" alt="Netflix Logo" />
        <div className="flex items-center">
          {storeUser && (
            <>
          <img src="https://th.bing.com/th/id/OIP.kYYbdJhBIh1SEi8MKTPYpgHaHa?w=183&h=183&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3"
            alt="user icon"
            className="w-8 h-8 m-4" />
          <button className="text-blue-500 hover:text-gray-300" onClick={handleSignOut}>Sign Out</button>
            </>
          )}
        </div>

    </div>
  )
}
