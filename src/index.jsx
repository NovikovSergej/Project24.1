/*
    ДЗ 24.1. Перший реакт-додаток

    Сгенерувати свій перший реакт-додаток. Зробити інтерфейс для SWAPI. Увага, тільки інтерфейс, без логіки запитів та подій.

    Використати bootstrap через CDN
    За потреби свого набору стилів, додати їх через CSS файл
*/

import React from "react";
import ReactDOM from 'react-dom/client';
import App from './App';

const rootEl = document.getElementById('main');
const root = ReactDOM.createRoot(rootEl);

root.render(
    <App />
);