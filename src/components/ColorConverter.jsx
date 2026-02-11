import { useState, useEffect } from "react"

function hexToRgb(hex) {
    const hexRegex = /^#([A-Fa-f0-9]{6})$/;
    const match = hex.match(hexRegex);
    if (match) {
        const hexColor = match[1];
        const r = parseInt(hexColor.substr(0, 2), 16);
        const g = parseInt(hexColor.substr(2, 2), 16);
        const b = parseInt(hexColor.substr(4, 2), 16);
        return `rgb(${r}, ${g}, ${b})`;
    }
    return;
}
    
export function ColorConverter() {
    const [value, setValue] = useState('');

    const rgbResult = value.length === 7 ? hexToRgb(value) || 'Ошибка!' : '';

    useEffect(() => {
        if (rgbResult && rgbResult !== 'Ошибка!') {
            document.body.style.backgroundColor = rgbResult;
            document.body.classList.remove('error');
        } else if (rgbResult === 'Ошибка!') {
            document.body.style.backgroundColor = null;
            document.body.classList.add('error');
        }
    }, [rgbResult]);

    const handleChange = (e) => {
        setValue(e.target.value);
    }

    return (
        <label className="container">
            <input
                type="text"
                className="input-field"
                id="colorInput"
                placeholder="Введите код цвета..."
                maxLength={7}
                value={value}
                onChange={handleChange}
            />
            <span className="result" id="result">{rgbResult}</span>
        </label>
    )
}
