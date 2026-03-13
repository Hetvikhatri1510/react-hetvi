import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function StudentInfo(props) {
  return (
    <div>
      <h3>Student Information</h3>
      <p>Name: {props.name}</p>
      <p>Course: {props.course}</p>
    </div>
  );
}
export default StudentInfo


