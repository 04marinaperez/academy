import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { createRoot } from 'react-dom/client';

import 'onsenui/css/onsenui.css';
import 'onsenui/css/onsen-css-components.css';

import './style.css'

import Editor from './editor'
import Home from './home'
import Login from './login'
import Register from './register'
import Dashboard from './dashboard'

import Test from './editor/test/001/index.jsx'


const root = createRoot(document.getElementById("app"));

const Layout = () => {
  return (
    <div>

          <BrowserRouter>
            <Routes>
              <Route
                path="/"
                element={<Home />}
              />
              
              <Route path="/home" element={<Home />} />
              
              <Route path="/login" element={<Login />} />
              
              <Route path="/register" element={<Register />} />
              
              <Route path="/dashboard" element={<Dashboard />} />
              
              <Route path="/editor" element={<Editor />} />
              
              <Route path="/test/*" element={<Test />} />
            </Routes>
          </BrowserRouter>
    </div>
  );
};

root.render(<Layout />);
