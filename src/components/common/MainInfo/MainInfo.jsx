import styles from './MainInfo.module.css';

const MainInfo = ({ title, subtitle, description }) => {
    return (
        <div className={styles.mainInfo}>
          <div className={styles.mainInfoContent}>
            <h1 className={styles.mainInfoTitle}>{title}</h1>
            <p className={styles.mainInfoSubtitle}>{subtitle}</p>
            <p className={styles.mainInfoDescription}>{description}</p>
          </div>
        </div>
    )
}
export default MainInfo;