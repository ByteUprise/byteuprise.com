import React from 'react';
import Header from './Header';
import Users from './Users';

export default function page() {
  return (
    <div className='bg-black text-white overflow-x-hidden'>
        <Header/>
        <Users/>
    </div>
  )
}
