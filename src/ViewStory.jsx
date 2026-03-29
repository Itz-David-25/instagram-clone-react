import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function ViewStory() {
  const { id, tot } = useParams();
  const [story, setStory] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3000/story/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => setStory(data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!story) {
    return <div>Loading...</div>;
  }

  if (id > tot || id < 1 ){
    navigate('/');
  }

  return (
    <div>

    <div className="d-flex justify-content-center align-items-center vh-100">

    <Link to={`http://localhost:5173/story/${Number(id) - 1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i>Prev</Link>

    <img src={story.image} alt="story" className="vh-100 w-60 h-100 m-2" />

    <Link to={`http://localhost:5173/story/${Number(id) + 1}/${tot}`}><i className="bi bi-arrow-right-circle-fill ms-2">Next</i></Link>
    </div>

    </div>
  );
}