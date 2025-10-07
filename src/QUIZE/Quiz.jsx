import React, { useState } from 'react'
import './Quiz.css'
import { data } from './Data';

const Quiz = () => {

    let[index,setIndex]=useState(0);
    let[question,setQuestion]=useState(data[index]);
  return (
    <div className='contanier'>
      <h1>Quiz App</h1>
      <hr />
      <h2> {index+1}.{}</h2>
      <ul>
        <li>Modem</li>
        <li>Router</li>
        <li>Lan Cable</li>
        <li> Pen Drive</li>
      </ul>
      <button>Next</button>
      <div className='index'>1 of 5 question</div>
    </div>
  )
}

export default Quiz
