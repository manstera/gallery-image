import React from 'react';

export default function Button({ onClick }) {
    return (
        <div className="button-wrap">
            <button type="button" className="load-more" onClick={onClick}>
                Load more
            </button>
        </div>
    );
}
