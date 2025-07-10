import styles from './UserList.module.css'

export default function UserList()
{
    return(
        <div className={styles.userList}>
            <div className={styles.search}>
                <div className={styles.searchBar}>
                    <img src="/search.png" alt="" />
                    <input type="text" placeholder='Search'/>
                    <img src="/newchat.png" alt="" className={styles.newChat}/>
                </div>
            </div>
        </div>
    )
}