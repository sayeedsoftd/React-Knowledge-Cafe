
import './App.css'
import Blogs from './components/blogs/Blogs'
import Header from './components/header/Header'
import Bookmarks from './components/Bookmarks/Bookmarks'
import { useState } from 'react'

function App() {
  const [bookmarks,setBookmarks]=useState([]);
  const handelAddToBookmarks = blog =>{
    const newBookmarks=[...bookmarks,blog];
    setBookmarks(newBookmarks);
  }
 

  return (
    <>
      
      <div className='mx-4'>
        <Header></Header>
      <div className='md:flex'>
        <Blogs handelAddToBookmarks={handelAddToBookmarks}>          
        </Blogs>
        <Bookmarks bookmarks={bookmarks}></Bookmarks>
      </div>
      </div>
      
     
      
    </>
  )
}

export default App
