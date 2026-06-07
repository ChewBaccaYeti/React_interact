import axios from 'axios';

axios.defaults.baseURL = 'https://pixabay.com/api';

// CRA inlines REACT_APP_* vars into the client bundle at build time, so this
// key is unavoidably public in any browser-only app. The env var keeps it out
// of source; a real secret would need a server-side proxy. Fallback keeps the
// sandbox demo working when no .env value is set.
const API_KEY =
  process.env.REACT_APP_PIXABAY_KEY || '35193871-7d122815c37d1c9f4ada7ea8e';

const fetchImages = async (query, page) => {
  const { data } = await axios.get(
    `/?q=${query}&page=${page}&key=${API_KEY}&image_type=photo&orientation=horizontal&per_page=12`
  );
  return data;
};

export default fetchImages;
