import React from 'react'
import profile from "../assets/profile.png";
import cam from "../assets/cam.svg";
import {useSelector} from "react-redux";
import { Navigate } from 'react-router-dom';
import "../css/ProfilePage.css";

const ProfilePage = () => {

  const username = useSelector((state) => state.auth.currentUser);
  const users = useSelector((state) => state.auth.users);

  if (!username || !users[username]) {
    return <Navigate to="/" />;
  }

  const name = users[username].name;
  const desc = users[username].profileDesc;

  return (
    <>
      <div className='navbar'>Account Settings</div>
      <div className='profile-container'>
        <div className='profile-info'>
          <div className='profile-picture'>
            <img className='profile-icon' src={profile} alt='profile-image'/>
            <img className='upload-icon' src={cam} alt='upload-icon'/>
          </div>
          <div className='profile-details'>
            <div className='profile-name'>
              {name}
            </div>
            <div className='profile-email'>
              {username}
            </div>
          </div>
        </div>
        <div className='profile-desc'>
          {desc}
        </div>
      </div>
    </>
  )
}

export default ProfilePage