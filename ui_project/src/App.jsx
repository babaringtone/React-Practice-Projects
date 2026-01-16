import { useState } from 'react'
import './App.css'
import Section1 from './components/Section1/Section1';
import Section2 from './components/Section2/Section2';

function App() {
  const users = [
    {img:'https://plus.unsplash.com/premium_photo-1661641353075-f0eaf2d82aae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D', 
     intro:'1', 
     color:'royalblue',
     tag:'Satisfied'},

    {img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D', 
     intro:'2',
     color:'orange', 
     tag:'UnderServed'},

    {img:'https://images.unsplash.com/photo-1622151834625-66296f9f0e96?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTcxfHx3b3JraW5nfGVufDB8fDB8fHww', 
     intro:'3',
     color:'purple', 
     tag:'UnderBanked'},

     {img:'https://plus.unsplash.com/premium_photo-1661759606602-0010d44261b9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG1hbmFnZXJzfGVufDB8fDB8fHww', 
     intro:'4', 
     color:'teal',
     tag:'UnderService'},
  ]

  return (
    <>
      <Section1 users={users}  />
      <Section2 />
    </>
  )
}

export default App
