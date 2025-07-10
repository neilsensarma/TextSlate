import styles from './Users.module.css'
import Info from './UserInfo/Info'
import UserList from './UserInfo/UserList/UserList'


export default function Users()
{
    return(
        <div className={styles.users}>
            <Info></Info>
            <UserList></UserList>
        </div>
    )
}