import styles from './InfoCard.module.css';
import { Link } from 'react-router-dom';

const InfoCard = ({ title, content, isLink = false, link }) => {
    const linkUrl = link || title.toLowerCase();
    
    return (
        isLink ? (
            <Link to={`/surface-info/${linkUrl}`} className={`${styles.infoCard} ${styles.infoCardLink}`}>
                <h3 className={`${styles.infoCardTitle} ${styles.coloredSubTitle}`}>{title}</h3>
                <p className={styles.infoCardContent}>{content}</p>
            </Link>
        ) : (
            <div className={styles.infoCard}>
                <h3 className={`${styles.infoCardTitle} ${styles.coloredSubTitle}`}>{title}</h3>
                <p className={styles.infoCardContent}>{content}</p>
            </div>
        )
    )
}

export default InfoCard;