import styles from './Info.module.css'

export default function Info()
{
    return(
        <div className={styles.userInfo}>
            <div className={styles.userInfo}>
                <img src="/DisplayPicture.webp" alt="" className={styles.userPhoto}/>
                <h4>Svetlana</h4>
            </div>
        </div>
    )
}