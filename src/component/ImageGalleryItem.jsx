import React from 'react';


export default function ImageGalleryItem({ image, onClick }) {
    const { webformatURL, tags } = image;

    return (
        <li className="gallery-item" onClick={onClick} tabIndex={0} role="button" aria-label={`Open ${tags}`}>
            <img src={webformatURL} alt={tags} className="gallery-image" />
        </li>
    );
}
