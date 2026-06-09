import { useState } from 'react';
import { WorldClockForm } from './components/WorldClockForm/WorldClockForm';
import { WorldClockList } from './components/WorldClockList/WorldClockList';
import type { Clock } from './types/clock';
import { v4 as uuidv4 } from 'uuid';
import './App.css';

function App() {
    const [clocks, setClocks] = useState<Clock[]>([]);

    const handleAddClock = (newClock: { city: string; utc: number }) => {
        const clockWithId: Clock = {
            id: uuidv4(),
            city: newClock.city,
            utc: newClock.utc,
        };
        setClocks((prev) => [...prev, clockWithId]);
    };

    const handleRemoveClock = (id: string) => {
        setClocks((prev) => prev.filter((clock) => clock.id !== id));
    };

    const existingCities = clocks.map((clock) => clock.city);

    return (
        <div className="app">
            <h1>Мировые часы</h1>
            <WorldClockForm onAdd={handleAddClock} existingCities={existingCities} />
            <WorldClockList clocks={clocks} onRemoveClock={handleRemoveClock} />
        </div>
    );
}

export default App;
