import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css';
import AddReview from './components/add-review';
import MoviesList from './components/movies-list';
import Movie from './components/movie';
import Login from './components/login';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';


function App() {

  const [user, setUser] = useState(null)

  const login = async (user = null ) => {
    setUser(user)
  }

  const logout = async () => {
    setUser(null)
  }

  /* const diffUrlSameComp = ['/', '/movies'] */
  return (
    <div className="App">
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">Movie Reviews</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to={'/movies'}>
                Movies
              </Nav.Link>
              {/* <Nav.Link> */}
              {user ? (<Nav.Link as={Link} onClick={logout}>Logout User</Nav.Link>) : (<Nav.Link as={Link} to={'/login'}>Login</Nav.Link>)}
              {/*  </Nav.Link> */}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Routes>
        {/* {diffUrlSameComp.map(path => <Route path={path} key={path} element= {<MoviesList />}> </Route> )} */}
        <Route path='/' element={<MoviesList />}></Route>
        <Route path='/movies' element={<MoviesList />}></Route>
        <Route path='/movies/:id/review' element={ <AddReview user={user} />}></Route>
        <Route path='/movies/:id' element={ <Movie user={user} />}></Route>
        <Route path='/login' element={ <Login  login={login} />}></Route>
      </Routes>
    </div>
  );
}

export default App;
