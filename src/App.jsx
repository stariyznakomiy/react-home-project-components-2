import { useState } from 'react';
import styles from './App.module.css';
import data from './data.json';

export const App = () => {
    const [steps, setSteps] = useState(data);
    const [activeIndex, setActiveIndex] = useState(0);

    const onPrevButtonClick = () => {
        setActiveIndex(activeIndex - 1);
    };

    const onNextButtonClick = () => {
        setActiveIndex(activeIndex + 1);
    };

    const onStepButtonClick = (step) => {
        setActiveIndex(step);
    };

    const onRepeatButtonClick = () => {
        setActiveIndex(0);
    };

    let isFirstStep = activeIndex == 0;
    let isLastStep = activeIndex == steps.length - 1;

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1>Инструкция по готовке пельменей</h1>
                <div className={styles.steps}>
                    <div className={styles['steps-content']}>{steps[activeIndex].content}</div>
                    <ul className={styles['steps-list']}>
                        {steps.map(({ id, title }, index) => (
                            <li
                                className={
                                    styles['steps-item'] +
                                    ' ' +
                                    (index == activeIndex
                                        ? styles.active + ' ' + styles.done
                                        : index < activeIndex
                                          ? styles.done
                                          : '')
                                }
                                key={id}
                            >
                                <button
                                    className={styles['steps-item-button']}
                                    onClick={() => onStepButtonClick(index)}
                                >
                                    {index + 1}
                                </button>
                                {title}
                            </li>
                        ))}
                    </ul>
                    <div className={styles['buttons-container']}>
                        <button
                            className={styles.button}
                            disabled={isFirstStep}
                            onClick={onPrevButtonClick}
                        >
                            Назад
                        </button>
                        <button
                            className={styles.button}
                            onClick={isLastStep ? onRepeatButtonClick : onNextButtonClick}
                        >
                            {isLastStep ? 'Начать сначала' : 'Далее'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
