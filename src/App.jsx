import React, { useContext, useEffect } from 'react';
import Navbar from './components/Navbar';
import News from './Pages/News';
import { ThemeContext } from './Context/ThemeContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {useState} from 'react'


const App = () => {
  const [articles, setArticles] = useState([])
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark"); // ✅ add dark class
    } else {
      document.documentElement.classList.remove("dark"); // ✅ remove dark class
    }
  }, [theme]);

  return (
    <BrowserRouter>
     <div className="min-h-screen bg-base-100 text-base-content">
      <Navbar setArticles={setArticles}/>
      <Routes>
        <Route path='/' element={<News country='us' category='general' articles={articles} setArticles={setArticles}/>}></Route>
        <Route path='/business' element={<News country='us' category='business' articles={articles} setArticles={setArticles}/>}></Route>
        <Route path='/entertainment' element={<News country='us' category='entertainment' articles={articles} setArticles={setArticles}/>}></Route>
        <Route path='/general' element={<News country='us' category='general' articles={articles} setArticles={setArticles}/>}></Route>
        <Route path='/health' element={<News country='us' category='health' articles={articles} setArticles={setArticles}/>}></Route>
        <Route path='/science' element={<News country='us' category='science' articles={articles} setArticles={setArticles}/>}></Route>
        <Route path='/sports' element={<News country='us' category='sports' articles={articles} setArticles={setArticles}/>}></Route>
        <Route path='/technology' element={<News country='us' category='technology' articles={articles} setArticles={setArticles}/>}></Route>
      </Routes>
        
     </div>
     </BrowserRouter>
  );
};

export default App;
