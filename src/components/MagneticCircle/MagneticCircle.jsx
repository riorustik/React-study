import styles from './MagneticCircle.module.css';
import {Link, NavLink} from "react-router";

// strength — сила притяжения (по умолчанию 6; чем больше число, тем меньше сдвиг)
export const MagneticCircle = ({ href, className = '', strength = 6, children }) => {

    const handleMouseMove = (e) => {
        const circle = e.currentTarget;
        const rect = circle.getBoundingClientRect();

        // Находим центр круга
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Считаем смещение курсора от центра
        const moveX = (e.clientX - centerX) / strength;
        const moveY = (e.clientY - centerY) / strength;

        // Обновляем CSS-переменные
        circle.style.setProperty('--x', `${moveX}px`);
        circle.style.setProperty('--y', `${moveY}px`);
    };

    const handleMouseLeave = (e) => {
        const circle = e.currentTarget;
        circle.style.setProperty('--x', '0px');
        circle.style.setProperty('--y', '0px');
    };

    return (
        <NavLink
            to={href}
            // Объединяем базовый класс круга из этого компонента и внешний класс сетки (если передан)
            className={`${styles.circle} ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {children}
        </NavLink>
    );
};


// Компонент интерактивного круга, который тянется за курсором
// // 1. Функция, которая двигает тот круг, над которым сейчас находится мышка
// const handleMouseMove = (e) => {
//     const circle = e.currentTarget;
//     // Узнаем размеры и положение конкретного круга на экране
//     const rect = circle.getBoundingClientRect();
//
//     // Находим центр этого круга
//     const centerX = rect.left + rect.width / 2;
//     const centerY = rect.top + rect.height / 2;
//
//     // Считаем смещение от центра и делим на 6, чтобы движение было плавным и небольшим
//     const moveX = (e.clientX - centerX) / 6;
//     const moveY = (e.clientY - centerY) / 6;
//
//     // Записываем координаты в CSS-переменные прямо у этого элемента
//     circle.style.setProperty('--x', `${moveX}px`);
//     circle.style.setProperty('--y', `${moveY}px`);
// };
//
// // 2. Функция, которая возвращает круг в исходную точку, когда мышка уходит
// const handleMouseLeave = (e) => {
//     const circle = e.currentTarget;
//     circle.style.setProperty('--x', '0px');
//     circle.style.setProperty('--y', '0px');
// };
