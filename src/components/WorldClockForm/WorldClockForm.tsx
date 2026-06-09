import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import styles from './WorldClockForm.module.css';

interface WorldClockFormProps {
    onAdd: (clock: { city: string; utc: number }) => void;
    existingCities: string[];
}

export function WorldClockForm({ onAdd, existingCities }: WorldClockFormProps) {
    const [city, setCity] = useState('');
    const [utc, setUtc] = useState('');
    const [error, setError] = useState('');

    const handleCityChange = (e: ChangeEvent<HTMLInputElement>) => {
        setCity(e.target.value);
        if (error) setError('');
    };

    const handleUtcChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUtc(e.target.value);
        if (error) setError('');
    };

    const parseUTC = (value: string): number | null => {
        const trimmed = value.trim();
        if (trimmed === '') return null;
        // Разрешаем ввод: "+3", "3", "-5"
        const num = Number(trimmed);
        if (isNaN(num)) return null;
        return num;
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmedCity = city.trim();
        const utcNumber = parseUTC(utc);

        if (!trimmedCity) {
            setError('Введите название города');
            return;
        }
        if (utcNumber === null) {
            setError('Введите корректный часовой пояс (число от -12 до 14)');
            return;
        }
        if (utcNumber < -12 || utcNumber > 14) {
            setError('Часовой пояс должен быть числом от -12 до 14');
            return;
        }
        if (existingCities.includes(trimmedCity)) {
            setError(`Город "${trimmedCity}" уже добавлен`);
            return;
        }

        onAdd({ city: trimmedCity, utc: utcNumber });
        setCity('');
        setUtc('');
        setError('');
    };

    return (
        <form className={styles.worldClockForm} onSubmit={handleSubmit}>
            <label htmlFor="city">Город</label>
            <input id="city" type="text" value={city} onChange={handleCityChange} required />
            <label htmlFor="utc">Часовой пояс (UTC)</label>
            <input
                id="utc"
                type="text"
                placeholder="Пример: +3, 3 или -5"
                value={utc}
                onChange={handleUtcChange}
                required
            />
            {error && <div className={styles.error}>{error}</div>}
            <button type="submit">Добавить</button>
        </form>
    );
}
