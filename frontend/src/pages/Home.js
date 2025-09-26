// import React, { useState, useEffect, useContext } from 'react';
// import { Link } from 'react-router-dom';
// import api from '../services/api';
// import { AuthContext } from '../context/AuthContext';

// const Home = () => {
//   const [posts, setPosts] = useState([]);
//   const { user } = useContext(AuthContext);

//   useEffect(() => {
//     if (user) {
//       api.get('/posts')
//         .then(response => setPosts(response.data))
//         .catch(error => console.error('Error fetching posts:', error));
//     }
//   }, [user]);

//   return (
//     <div>
//       <h1>Blog Posts</h1>
//       {posts.length === 0 ? (
//         <p>No posts yet. {user ? 'Create one!' : 'Login to view posts.'}</p>
//       ) : (
//         <ul>
//           {posts.map(post => (
//             <li key={post.id}>
//               <Link to={`/posts/${post.id}`}>{post.title}</Link>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default Home;
// import React, { useState, useEffect, useContext } from 'react';
// import { Link } from 'react-router-dom';
// import api from '../services/api';
// import { AuthContext } from '../context/AuthContext';

// const Home = () => {
//   const [posts, setPosts] = useState([]);
//   const { user } = useContext(AuthContext);

//   useEffect(() => {
//     if (user) {
//       api.get('/posts')
//         .then(response => setPosts(response.data))
//         .catch(error => console.error('Error fetching posts:', error));
//     }
//   }, [user]);

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts</h1>
//       {posts.length === 0 ? (
//         <p className="text-center text-gray-600">
//           No posts yet. {user ? <Link to="/create-post" className="text-blue-600 hover:underline">Create one!</Link> : 'Login to view posts.'}
//         </p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {posts.map(post => (
//             <div key={post.id} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
//               <Link to={`/posts/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
//                 {post.title}
//               </Link>
//               <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;
// import React, { useState, useEffect, useContext } from 'react';
// import { Link } from 'react-router-dom';
// import api from '../services/api';
// import { AuthContext } from '../context/AuthContext';

// const Home = () => {
//   const [posts, setPosts] = useState([]);
//   const { user } = useContext(AuthContext);

//   useEffect(() => {
//     if (user) {
//       api.get('/posts')
//         .then(response => setPosts(response.data))
//         .catch(error => console.error('Error fetching posts:', error));
//     }
//   }, [user]);

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts</h1>
//       {posts.length === 0 ? (
//         <p className="text-center text-gray-600">
//           No posts yet. {user ? <Link to="/create-post" className="text-blue-600 hover:underline">Create one!</Link> : 'Login to view posts.'}
//         </p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {posts.map(post => (
//             <div key={post.id} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
//               <Link to={`/posts/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
//                 {post.title}
//               </Link>
//               {post.image && (
//                 <img
//                   src={`http://localhost:5000/uploads/${post.image}`}
//                   alt={post.title}
//                   className="mt-2 w-full h-48 object-cover rounded-md"
//                 />
//               )}
//               <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;

// import React, { useState, useEffect, useContext } from 'react';
// import { Link } from 'react-router-dom';
// import api from '../services/api';
// import { AuthContext } from '../context/AuthContext';

// const Home = () => {
//   const [posts, setPosts] = useState([]);
//   const { user } = useContext(AuthContext);

//   useEffect(() => {
//     api.get('/posts')
//       .then(response => setPosts(response.data))
//       .catch(error => console.error('Error fetching posts:', error));
//   }, []); // Removed user dependency to fetch posts always

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts</h1>
//       {posts.length === 0 ? (
//         <p className="text-center text-gray-600">
//           No posts yet. {user ? <Link to="/create-post" className="text-blue-600 hover:underline">Create one!</Link> : 'Login to create a post.'}
//         </p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {posts.map(post => (
//             <div key={post.id} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
//               <Link to={`/posts/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
//                 {post.title}
//               </Link>
//               {post.image && (
//                 <img
//                   src={`http://localhost:5000/uploads/${post.image}`}
//                   alt={post.title}
//                   className="mt-2 w-full h-48 object-cover rounded-md"
//                 />
//               )}
//               <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;

// import React, { useState, useEffect, useContext } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import api from '../services/api';
// import { AuthContext } from '../context/AuthContext';

// const Home = () => {
//   const [posts, setPosts] = useState([]);
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();

//   useEffect(() => {
//     api.get('/posts')
//       .then(response => setPosts(response.data))
//       .catch(error => console.error('Error fetching posts:', error));
//   }, []);

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts</h1>
//       {posts.length === 0 ? (
//         <p className="text-center text-gray-600">
//           No posts yet. {user ? <Link to="/create-post" className="text-blue-600 hover:underline">Create one!</Link> : 'Login to create a post.'}
//         </p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {posts.map(post => (
//             <div key={post.id} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
//               <Link to={`/posts/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
//                 {post.title}
//               </Link>
//               {post.image && (
//                 <img
//                   src={`http://localhost:5000/uploads/${post.image}`}
//                   alt={post.title}
//                   className="mt-2 w-full h-48 object-cover rounded-md"
//                 />
//               )}
//               <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;
// import React, { useState, useEffect, useContext } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import api from '../services/api';
// import { AuthContext } from '../context/AuthContext';

// const Home = () => {
//   const [posts, setPosts] = useState([]);
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();

//   useEffect(() => {
//     api.get('/posts')
//       .then(response => setPosts(response.data))
//       .catch(error => console.error('Error fetching posts:', error));
//   }, []);

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts</h1>
//       {posts.length === 0 ? (
//         <p className="text-center text-gray-600">
//           No posts yet. {user ? <Link to="/create-post" className="text-blue-600 hover:underline">Create one!</Link> : 'Login to create a post.'}
//         </p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {posts.map(post => (
//             <div key={post.id} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
//               <Link to={`/posts/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
//                 {post.title}
//               </Link>
//               <p className="text-gray-500 text-sm mt-1">By {post.username}</p>
//               {post.image && (
//                 <img
//                   src={`http://localhost:5000/uploads/${post.image}`}
//                   alt={post.title}
//                   className="mt-2 w-full h-48 object-cover rounded-md"
//                 />
//               )}
//               <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;
import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/posts')
      .then(response => setPosts(response.data))
      .catch(error => console.error('Error fetching posts:', error));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">Blogs</h1>
      {posts.length === 0 ? (
        <p className="text-center text-gray-600">
          No posts yet. {user ? <Link to="/create-post" className="text-blue-600 hover:underline">Create one!</Link> : 'Login to create a post.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <div key={post.id} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
              <Link to={`/posts/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
                {post.title}
              </Link>
              <p className="text-gray-500 text-sm mt-1">By {post.username}</p>
              {post.image && (
                <img
                  src={`http://localhost:5000/uploads/${post.image}`}
                  alt={post.title}
                  className="mt-2 w-full h-48 object-cover rounded-md"
                />
              )}
              <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
              <div className="mt-4">
                <p className="text-gray-700">Comments: {post.comments_count || 0}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;