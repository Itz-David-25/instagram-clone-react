import { useState, useEffect} from "react";

function Posts(){
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/posts").
        then((data) => data.json()).
        then((data) => setPosts(data)).
        catch((err) => console.log(err))
    }, []);



    return(
    <div className="d-flex justify-content-center flex-column gap-3 story" >
            {posts.length > 0 ? (
                <div>{posts.map((post) => (
                  <div key={post.id}>
                    <div className="d-flex">
                        <img className="db rounded-circle " src={post.user.profile_picture} alt="profile pic" />
                        <h6 className="ms-2">{post.user.username}</h6>
                    </div>
                    <img className="db-img" src={post.image} alt="post pic" />

                    <div>
                        <i className="bi bi-heart m-2"></i>
                        <i className="bi bi-chat m-2"></i>
                        <i className="bi bi-send m-2"></i>
                        </div>

                    <div>
                        <b className="ms-0.1">{post.likes} likes</b>
                    </div>
                    <div className="post-cap">{post.caption}</div>
                   
                    </div>
                ))}
            </div>
            ): (
            <div>Loading Posts</div>
            )}
        </div>
    );
}   
export default Posts;