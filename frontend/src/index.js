import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
import Counter from './Component/Counter';
import Register from './Component/Register';
import Login from './Component/Login';
import Main from './Component/Main';
import Home from './Component/Home';
// import Fir from '.Component/First';
// import { First } from './Component/First';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <First/> */}
    {/* <Fir/> */}
    {/* <javascript/> */}
    {/* <Counter/> */}
    {/* <Register/> */} 
    {/* <Login/> */} 
  <Main/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
