import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>React App</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.id} - {post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
