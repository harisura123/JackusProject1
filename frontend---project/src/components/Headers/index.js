import './index.css'
import { Link } from 'react-router-dom'
const Headers = () => (
    <div className='Header_1'>
        <img src='https://res.cloudinary.com/learning-platform/image/fetch/dpr_auto,w_auto,f_auto,q_auto/https%3A%2F%2Fwww.ajackus.com%2Fimages%2Flogo-icon-blue.svg' alt='ajackus' className='imageElement' />
        <ul className='Ul_1'>
            <li className='user_li_1'>
            <Link to='/'>
            UsersList
            </Link>
            </li>
            <li className='user_li_2'>
            <Link to='/add'>
            UsersForm
            </Link>
            </li>
        </ul>
    </div>
)

export default Headers