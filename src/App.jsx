import { useState,useEffect } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([]);
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res)=>res.json())
    .then((data)=>setJokes(data))
  },[]);

  return (
    <div>
      <ul>
        {{map(posts((post)=>{
          <li key={post.userId}>
            {post.title}-{post.body}
          </li>
  ))}
      </ul>
    </div>
  )
}

export default App;
