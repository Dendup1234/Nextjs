import React from 'react'

const UserDetails = ({params}: {params:{id:string}}) => {
  const {id} = params;
  return (
    <div>
        <h1>User details {id}</h1>     
    </div>
  )
}
export default UserDetails
