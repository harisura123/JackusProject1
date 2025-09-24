import './index.css'
import Headers from '../Headers';
import {useState,useEffect} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios'

function UpdateForm() {
    const {id} = useParams()
    const [first, setFirst] = useState()
    const [last, setLast] = useState()
    const [email, setEmail] = useState()
    const [department, setDepartment] = useState()
    const navigate = useNavigate()
 
    useEffect(() => {
       axios.get('https://jackusbackend1.onrender.com/auth/getUser/'+id)
        .then(res => {console.log(res)  
         setFirst(res.data.first)
         setLast(res.data.last)
         setEmail(res.data.email)
         setDepartment(res.data.department)
    })
        .catch(err => console.log(err))
    }, [])
    
    
    const onUpdateELement = e => {
        e.preventDefault()
        axios.put('https://jackusbackend1.onrender.com/auth/update/'+id, {first, last, email, department})
        .then(result => {console.log(result) 
                        navigate('/')})
        .catch(err => console.log(err))
    } 
    return (
            <>
                <Headers />
                <div className='div_1'>
                    <div className='div_11'>
                    <h1 className='Heading'>Edit User</h1>
                    <form className='div_2' onSubmit={onUpdateELement}>
                        <div className='form1'>
                            <label htmlFor='first' className='labelHead'>FirstName</label>
                            <input type='text' id='first' placeholder='Enter Your First Name' className='InputElement' value={first} onChange={e => setFirst(e.target.value)} />
                        </div>
                        <div className='form1'>
                            <label htmlFor='last' className='labelHead'>LastName</label>
                            <input type='text' id='last' placeholder='Enter Your Last Name' className='InputElement' value={last} onChange={e => setLast(e.target.value)}/>
                        </div>
                        <div className='form1'>
                            <label htmlFor='email' className='labelHead'>Email</label>
                            <input type='email' id='email' placeholder='Enter Your Email' className='InputElement' value={email} onChange={e => setEmail(e.target.value)}/>
                        </div>
                        <div className='form1'>
                            <label htmlFor='department' className='labelHead'>Department</label>
                            <input type='text' id='department' placeholder='Enter Your Department' className='InputElement' value={department} onChange={e => setDepartment(e.target.value)}/>
                        </div>
                        <button className='Add-btn' type='submit'>Edit</button>
                    </form>
                    </div>
                </div>
            </>
    )
}

export default UpdateForm