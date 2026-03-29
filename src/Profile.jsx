import axios from "axios";
import { useState, useEffect } from "react";

function Profile() { 
    const [profile, setProfile] = useState(null);
    const [followers, setFollowers] = useState([]);
    const [unfollowed, setUnfollowed] = useState(0);

    useEffect(() => {
       axios.get('http://localhost:3000/profile')
        .then(data => 
            setProfile(data.data))
        
        .catch(err => console.log(err))

        axios.get('http://localhost:3000/followers')
        .then(data => 
            setFollowers(data.data))
        .catch(err => console.log(err))
        
    }, [unfollowed]);    

    function handleChange(e){
        
        setProfile((prev) => ({
            ...prev, [e.target.name]: e.target.value
        }));
    }
    const handleUpdate = async () => {
        axios.put(`http://localhost:3000/profile/${profile}`)
        .then(console.log("updated"))
        .catch(err => console.log(err))
    }
    const handleUnfollow = async(id) => {
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(alert("unfollowed"))
        .then(setUnfollowed(!unfollowed))
        .catch(err => console.log(err))
    }

    return (
        <>
        <div className="m-5">
            {profile ? (
                <div>
                <img src={profile.profile_picture} alt="profile-img" className="profiles rounded-circle"/>
               <h5 className="m-2">{profile.username}</h5>

               <input type="text" value={profile.username} name="username" className="form-control my-4" onChange={handleChange} />
               <input type="text" name="profile_pic" value={profile.profile_picture} className="form-control" onChange={handleChange}/>
               <button className="btn btn-primary my-4" onClick={handleUpdate}>Update</button>
               </div>
            ): (
                <div>Loading Profile...</div>
            )
            }
            {followers.length > 0 ? (followers.map(follower => (
                        <div className="d-flex my-2" key={follower.id}>{follower.username} 
                        <button className="unfollow-btn btn btn-primary ms-auto" onClick={() => {handleUnfollow(follower.id)}}>Un Follow</button>
                        </div>
            ))
               
            ): (
                <div>Loading Followers</div>
            )
        }
        </div>
        
        </>
    );
}
export default Profile;