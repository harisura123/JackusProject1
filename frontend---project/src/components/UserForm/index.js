import './index.css'
import Headers from '../Headers'
import {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
function UsersForm() {
    const [first, setFirst] = useState()
    const [last, setLast] = useState()
    const [email, setEmail] = useState()
    const [department, setDepartment] = useState()
    const navigate = useNavigate()
    const onAddELement = event => {
        event.preventDefault()
        axios.post('https://jackusbackend1.onrender.com/auth/users', {first, last, email, department})
        .then(result => {console.log(result)
                navigate('/')
           })
        .catch(e => console.log(e))
    }
    return (
            <>
                <Headers />
                <div className='div_1'>
                <div className='div_11'>
                <h1 className='Heading'>Add User</h1>
                    <form className='div_2' onSubmit={onAddELement}>
                        <div className='form1'>
                        <label htmlFor='first' className='labelHead'>FirstName</label>
                        <input type='text' id='first' value={first} onChange={(e) => setFirst(e.target.value)} placeholder='Enter Your First Name' className='InputElement'/>
                        </div>
                        <div className='form1'>                      
                        <label htmlFor='last' className='labelHead'>LastName</label>
                        <input type='text' id='last' value={last} onChange={(e) => setLast(e.target.value)} placeholder='Enter Your Last Name' className='InputElement'/>
                        </div>
                        <div className='form1'>
                        <label htmlFor='email' className='labelHead'>Email</label>
                        <input type='email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter Your Email' className='InputElement'/>
                        </div>
                        <div className='form1'>
                        <label htmlFor='department' className='labelHead'>Department</label>
                        <input type='text' id='department' value={department} onChange={(e) => setDepartment(e.target.value)} placeholder='Enter Your Department' className='InputElement'/>
                        </div>
                        <button type='submit' className='Add-btn'>Add</button>
                    </form>
                </div>
            </div>    
            </>
    )
}

export default UsersForm