import styles from './InfoCardGrid.module.css';
import InfoCard from '../InfoCard/InfoCard';

const InfoCardGrid = ({ title, description, cards, gridType = "default", isLink = false }) => {
    const gridClass = gridType === "three-column" 
        ? styles.infoCardGridThreeColumn 
        : styles.infoCardGrid;
        
    return (
        <div className={styles.infoCardGridContainer}>
            <h2 className={styles.infoCardGridTitle}>{title}</h2>
            {description && <p className={styles.infoCardGridDescription}>{description}</p>}
            <div className={gridClass}>
                {cards.map((card, index) => (
                    <InfoCard 
                        key={index} 
                        title={card.title} 
                        content={card.content} 
                        isLink={isLink}
                        link={card.link}
                    />
                ))}
            </div>
        </div>
    );
}
export default InfoCardGrid;