import React, { useState } from 'react';


export default function Searchbar({ onSubmit }) {
    const [value, setValue] = useState('');

    const handleChange = e => setValue(e.currentTarget.value);

    const handleSubmit = e => {
        e.preventDefault();
        onSubmit(value.trim());

    };

    return (
        <header className="searchbar">
            <form className="form" onSubmit={handleSubmit}>
                <button type="submit" className="button" aria-label="Search">
                    <span className="button-label">Search</span>
                </button>

                <input
                    className="input"
                    type="text"
                    value={value}
                    onChange={handleChange}
                    autoComplete="off"
                    autoFocus
                    placeholder="Search images and photos"
                />
            </form>
        </header>
    );
}
