import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Stories(){

    const [stories, setStories] = useState([]);
    const navigate = useNavigate();
    let tot = 0;

    useEffect(() => {
        fetch("http://localhost:3000/story")
        .then(data => data.json())
        .then(data => setStories(data))
        .catch(err => console.log(err))
    }, [])
    return(
        <>
        <div className="storys d-flex align-items-center gap-2 p-2 border-bottom mb-3">
        <div className="d-none">{tot= stories.length}</div>
            {stories.length > 0 ? (
                stories.map((story) => (
                    <div key={story.id} onClick={() => {navigate(`/story/${story.id}/${tot}`)}} className="d-flex flex-column align-items-center">
                        <div className="gradient-border">
                        <img src={story.user.profile_picture} alt="db" className="story-db rounded-circle d-flex" />
                        </div>
                        <p className="mb-0">{story.user.username}</p>
                    </div>
                ))
            ) : (
                <p>Loading</p>
            )}
            
        </div>
        </>
    );
}       
export default Stories;