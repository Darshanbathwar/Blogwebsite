import React from 'react'
import Comment from './Comment'

const Comments = () => {
  return (
    <div className='flex flex-col gap-8 mx-10 mr-20'>
      <h1 className='text-xl text-gray-500 underline'>Comments</h1>
   <div className="area flex items-center gap-8 w-full justify-between">
   <textarea placeholder='Write a comment...' className='w-full  p-4 rounded-xl'/>
   <button className='bg-blue-800 px-4 py-3 rounded-xl text-white font-medium'>Send</button>
   </div>
   <Comment />
   <Comment />
   <Comment />
   <Comment />
   <Comment />
   <Comment />
      </div>
  )
}

export default Comments
