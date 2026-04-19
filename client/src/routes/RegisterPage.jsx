import React from 'react'
import { SignUp } from '@clerk/clerk-react'

const Register = () => {
  return (
    <div className='flex items-center absolute top-[15vh] right-[38vw] md:right-[36vw] w-[20vw] md:w-[20vw] md:h-[calc(100vh-120px)] justify-center'>
      <SignUp signInUrl="/login" />
    </div>
  )
}

export default Register
