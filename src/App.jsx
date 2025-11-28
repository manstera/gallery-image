import React, { useState, useEffect } from 'react';
import Searchbar from './component/SearchBar';
import ImageGallery from './component/ImageGallery';
import Button from './component/ImageGalleryButton';
import Loader from './component/Loader';
import Modal from './component/Modal';
import { fetchImages as apiFetchImages } from './services/api';

export default function App() {
  const [query, setQuery] = useState('');            
  const [images, setImages] = useState([]);          
  const [page, setPage] = useState(1);               
  const [loading, setLoading] = useState(false);     
  const [error, setError] = useState(null);          
  const [largeImage, setLargeImage] = useState(null); 


  useEffect(() => {
    if (!query) return; 

    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const fetched = await apiFetchImages(query, page, { signal: controller.signal });
        
        setImages(prev => (page === 1 ? fetched : [...prev, ...fetched]));
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Помилка при завантаженні');
      } finally {
        setLoading(false);
      }
    };
    load();

    return () => controller.abort();
  }, [query, page]);

  const handleSearchSubmit = newQuery => {
    if (newQuery.trim() === '') return;

    if (newQuery === query) return;
    setQuery(newQuery);
    setPage(1);
    setImages([]); 
    setError(null);
  };

  const handleLoadMore = () => setPage(prev => prev + 1);

  const openModal = largeImageURL => setLargeImage(largeImageURL);
  const closeModal = () => setLargeImage(null);

  return (
    <div className="App">
      <Searchbar onSubmit={handleSearchSubmit} />

      {error && <p className="error">Error: {error}</p>}

      <ImageGallery images={images} onImageClick={openModal} />

      {loading && <Loader />}

      {!loading && images.length > 0 && <Button onClick={handleLoadMore} />}

      {largeImage && <Modal largeImageURL={largeImage} onClose={closeModal} />}
    </div>
  );
}
