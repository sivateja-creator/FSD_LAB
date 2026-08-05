import React from 'react';
import './counter.css';

function CounterFunction() {
    const [count, setCount] = React.useState(0);

    function updateCounter(type) {
        if (type === 'add') {
            setCount(count + 1);
        } else {
            setCount(count - 1);
        }
    }

    return (
        <div className="counterLayout">
            <p className="heading">Counter - Function Program.</p>

            <p>Counter Value {count}</p>

            <div className="buttonLayout">
                <button className="button green" onClick={() => updateCounter('add')}>
                    Add Counter
                </button>
                <button className="button red" onClick={() => updateCounter('minus')}>
                    Minus Counter
                </button>
            </div>
        </div>
    );
}

export default CounterFunction;