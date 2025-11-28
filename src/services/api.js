
const DEFAULT_PER_PAGE = 12;

export async function fetchImages(query, page = 1, options = {}) {
    const key = process.env.REACT_APP_PIXABAY_KEY || '51502208-c7043fed5aafa34ea14c04678';
    const url = `https://pixabay.com/api/?q=${encodeURIComponent(query)}&page=${page}&key=${key}&image_type=photo&orientation=horizontal&per_page=${DEFAULT_PER_PAGE}`;

    const response = await fetch(url, { signal: options.signal });
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();


    return (data.hits || []).map(({ id, webformatURL, largeImageURL, tags }) => ({
        id,
        webformatURL,
        largeImageURL,
        tags,
    }));
}
