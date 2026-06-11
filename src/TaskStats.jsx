import React from 'react';

export default function TaskStats({ tasks }) {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const active = total - completed;

    return (
        <div className="stats">
            <span>Всего: {total}</span>
            <span>Активных: {active}</span>
            <span>Выполненных: {completed}</span>
        </div>
    );
}