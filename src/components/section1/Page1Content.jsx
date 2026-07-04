import React from 'react'
import Righttext from './Righttext'
import Lefttext from './Lefttext'

const Page1Content = (props) => {
  return (
    <div className= "px-6 py-10 items-center flex h-[90vh]  gap-8">
        <Lefttext /><Righttext users={props.users} />
    </div>
  )
}

export default Page1Content