import './index.css'
import Headers from '../Headers'
import {useState, useEffect} from 'react'
import axios from 'axios'
import {Link} from 'react-router-dom'
function UserList(){
    const [users, setUsers] = useState([])
    
    useEffect(() => {
    axios.get('https://jackusbackend1.onrender.com/auth/')
        .then(result => setUsers(result.data))
        .catch(err => console.log(err))
    })

    const handledelete = id => {
        axios.delete("https://jackusbackend1.onrender.com/auth/userdelete/"+id)
        .then(res => {console.log(res)
            window.location.reload()
        })
        .catch(err => console.log(err))
    }
    return (
    <>
    <Headers />
    <div className='User_div'>
        <div className='User_div_1'>
        <Link to='/add'><button type='button' className='AddBtns'>Add User+</button></Link>
        <table border={1} cellPadding={10} cellSpacing={0}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>FirstName</th>
                    <th>LastName</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
            {users.map((user, index) => {
                    return <tr>
                        <td className='tdHeading'>{index+1}</td>
                        <td className='tdHeading'>{user.first}</td>
                        <td className='tdHeading'>{user.last}</td>
                        <td className='tdHeading'>{user.email}</td>
                        <td className='tdHeading'>{user.department}</td>
                        <td><button type='button' className='updateBtn'><Link to={`/update/${user._id}`} className='LinkElement'>Edit</Link></button>
                        <button type='button' className='delBtn' onClick={e => handledelete(user._id)}>Delete</button>
                        </td>
                    </tr>
                })
            }
        </tbody>
        </table>
        </div>
    </div>
    </>
)
}

export default UserList