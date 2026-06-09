import { Component } from 'react';
import { getTimeForTimezone } from '../../utils/timeUtils';
import styles from './WorldClock.module.css';

interface WorldClockProps {
    id: string;
    city: string;
    utc: number;
    onRemove: (id: string) => void;
}

interface WorldClockState {
    currentTime: Date;
}

class WorldClock extends Component<WorldClockProps, WorldClockState> {
    private intervalId: number | null = null;

    constructor(props: WorldClockProps) {
        super(props);
        this.state = {
            currentTime: getTimeForTimezone(props.utc),
        };
    }

    componentDidMount(): void {
        this.startTimer();
    }

    componentDidUpdate(prevProps: WorldClockProps): void {
        if (prevProps.utc !== this.props.utc) {
            this.stopTimer();
            this.startTimer();
            this.setState({
                currentTime: getTimeForTimezone(this.props.utc),
            });
        }
    }

    componentWillUnmount(): void {
        this.stopTimer();
    }

    startTimer(): void {
        if (this.intervalId !== null) return;
        this.intervalId = window.setInterval(() => {
            this.setState({
                currentTime: getTimeForTimezone(this.props.utc),
            });
        }, 1000);
    }

    stopTimer(): void {
        if (this.intervalId !== null) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    handleRemove = (): void => {
        this.props.onRemove(this.props.id);
    };

    render() {
        const { city, utc } = this.props;
        const { currentTime } = this.state;
        const timeString = currentTime.toLocaleTimeString([], { hour12: false });
        const utcString = utc >= 0 ? `+${utc}` : `${utc}`;

        return (
            <div className={styles.worldClock}>
                <div className={styles.city}>
                    <h3>{city}</h3>
                    <p>{timeString}</p>
                </div>
                <div className={styles.rightColumn}>
                    <div className={styles.remove} onClick={this.handleRemove}>
                        ❌
                    </div>
                    <div className={styles.utc}>UTC {utcString}</div>
                </div>
            </div>
        );
    }
}

export default WorldClock;
