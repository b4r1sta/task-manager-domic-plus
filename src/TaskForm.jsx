import React, { useState } from 'react';

export default function TaskForm({ onAdd }) {
    const [text, setText] = useState('');
    const [tag, setTag] = useState('Учеба');

    const handleSubmit = (e) => {
        e.preventDefault(); // Предотвращаем перезагрузку страницы
        if (text.trim()) {
            onAdd(text, tag);
            setText(''); // Очищаем поле после добавления
        }
    };

    return (
        <form className="form-group" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Что нужно сделать?"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <select value={tag} onChange={(e) => setTag(e.target.value)}>
                <option value="Учеба">Учеба</option>
                <option value="Работа">Работа</option>
                <option value="Личное">Личное</option>
            </select>
            <button type="submit">Добавить</button>
        </form>
    );
}