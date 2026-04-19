import React from 'react'
import PostList from '../components/PostList'
import SideMenu from '../components/SideMenu'
import { useState } from 'react'

const PostListPage = () => {

  const[open,setOpen] = React.useState(false)

  return (
    <div>
      <h1 className='mb-8 text-2xl'>Development Blog</h1>
      <button onClick={()=>setOpen((prev)=>!prev)} className='bg-blue-800 p-2 text-sm text-white md:hidden mb-4 rounded-2xl'>{open? "Close":"Filter or search"}</button>
      <div className="flex flex-col-reverse md:flex-row gap-8">
      <div className="s">
      <PostList />
      </div>
      <div className={`${open?"block":"hidden"} md:block`}>
      <SideMenu />
      </div>
      </div>
      </div>
  )
}

export default PostListPage
