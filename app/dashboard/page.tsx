import Link from 'next/link'
import React from 'react'

const Dashboard = () => {
  return (
    <div>
        <h1> <Link href="/dashboard/user">User</Link></h1>
        <h1> <Link href="/dashboard/analytic">Analytics</Link></h1>
       
    </div>
  )
}

export default Dashboard
