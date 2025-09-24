import {BrowserRouter, Route, Routes} from 'react-router-dom'
import UserList from './components/UserList'
import UsersForm from './components/UserForm'
import UpdateForm from './components/UpdateForm';
import './App.css';

const App = () => (
  <BrowserRouter>
  <Routes>
    <Route index element={<UserList />}/>
    <Route path='/' element={<UserList />}/>
    <Route path='/add' element={<UsersForm />}/>
    <Route path='/update/:id' element={<UpdateForm/>}/>
  </Routes>
  </BrowserRouter>
  

)

export default App
