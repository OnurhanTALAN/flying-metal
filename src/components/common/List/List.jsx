import styles from './List.module.css';

const List = ({ title, items }) => {
    return (
        <div className={styles.listContainer}>
            <h2 className={styles.listTitle}>{title}</h2>
            <div className={styles.listContent}>
                <ul className={styles.list}>
                    {items.map((item, index) => (
                        <li key={index} className={styles.listItem}>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default List; 