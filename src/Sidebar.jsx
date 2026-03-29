import { useNavigate } from "react-router-dom";

function Sidebar(){

    const navigate = useNavigate();

    return(
        <>
        <div className="m-3 w-10 d-flex flex-column justify-content-between h-100 position-fixed ">
        <div className="d-flex flex-column gap-3 mt-3">
        <img className="logo-text" src="src\assets\instagram-new-logo.png" alt="" />
        <div><i className="bi bi-house-door-fill"></i>Home</div>
        <div><i className="bi bi-search"></i>Search</div>
        <div><i className="bi bi-compass"></i>Explore</div>
        <div><i className="bi bi-play-btn"></i>Reels</div>
        <div><i className="bi bi-send-dash"></i>Messages</div>
        <div><i className="bi bi-heart"></i>Notifications</div>
        <div><i className="bi bi-plus"></i>Create</div>
        <div onClick={() => navigate('/profile')}><i className="bi bi-person-circle"></i>Profile</div>
        </div>
          
        <div className="position-fixed bottom-0 d-flex flex-column gap-3 mt-5 border-top pt-3 border-secondary">
        <div><i className="bi bi-threads"></i>Threads</div>
        <div><i className="bi bi-list"></i>More</div>
        </div>
        </div>
        </>
    );
}
export default Sidebar;

// json-server --watch db.json --port 3000