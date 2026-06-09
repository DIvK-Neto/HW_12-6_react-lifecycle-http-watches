import WorldClock from '../WorldClock/WorldClock';
import type { Clock } from '../../types/clock';
import styles from './WorldClockList.module.css';

interface WorldClockListProps {
    clocks: Clock[];
    onRemoveClock: (id: string) => void;
}

export function WorldClockList({ clocks, onRemoveClock }: WorldClockListProps) {
    if (clocks.length === 0) {
        return (
            <div className={styles.empty}>
                <p>🕒 Нет добавленных часов</p>
                <p>Используйте форму выше, чтобы добавить часы</p>
            </div>
        );
    }

    return (
        <div className={styles.worldClockList}>
            {clocks.map((clock) => (
                <WorldClock
                    key={clock.id}
                    id={clock.id}
                    city={clock.city}
                    utc={clock.utc}
                    onRemove={onRemoveClock}
                />
            ))}
        </div>
    );
}
