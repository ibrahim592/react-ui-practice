import React from 'react'
import Card from './Card'

const Righttext = (props) => {
  return (
    <div className="h-full w-3/4 flex gap-6 overflow-x-auto">
      {props.users.map((user, index) => (
        <Card key={`${user.tag}-${index}`} user={user} index={index} />
      ))}
    </div>
  )
}

export default Righttext