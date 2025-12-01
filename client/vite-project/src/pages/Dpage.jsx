import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button, Form, Container, Image } from 'react-bootstrap';
import { Play } from 'lucide-react';

const SeriesPage = () => {
  const { slug } = useParams();
  const [episodeNumber, setEpisodeNumber] = useState(1);

  const getBaseURL = (seriesSlug) => {
    if (seriesSlug.includes('one-piece')) return 'https://animeisrael.website/watch/fulllink/op/fulllinkop';
    if (seriesSlug.includes('dragon-ball-z')) return 'https://animeisrael.website/watch/fulllink/dbz/fulllinkdbz';
    if (seriesSlug.includes('naruto')) return 'https://animeisrael.website/watch/fulllink/naruto/fulllinknaruto';
    if (seriesSlug.includes('dragon-ball-gt')) return 'https://animeisrael.site/watch/fulllink/dbgt/fulllinkdbgt';
    return '';
  };

  const getImageURL = (seriesSlug) => {
    if (seriesSlug.includes('one-piece')) return '/images/op_1.jpg';
    if (seriesSlug.includes('dragon-ball-z')) return '/images/dr.jpg';
    if (seriesSlug.includes('naruto')) return '/images/naruto.jpg';
    if (seriesSlug.includes('dragon-ball-gt')) return '/images/Dragon_Ball_GT.jpg';
    return '';
  };


  const baseURL = getBaseURL(slug);
  const videoLink = `${baseURL}-${episodeNumber}.php`;
  const imageSrc = getImageURL(slug);

  const handleInputChange = (e) => {
    const value = Math.max(1, parseInt(e.target.value, 10));
    setEpisodeNumber(value);
  };

  const increment = () => setEpisodeNumber((prev) => prev + 1);
  const decrement = () => setEpisodeNumber((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <Container className="text-center mt-5">
      <h3>🎬 צפייה בפרקים של {slug.replace(/-/g, ' ')}</h3>

      <div className="d-flex justify-content-center align-items-center gap-3 my-3">
        <Button variant="secondary" onClick={decrement}>&lt;</Button>
        <Form.Control
          type="number"
          value={episodeNumber}
          onChange={handleInputChange}
          min={1}
          style={{ width: '100px' }}
        />
        <Button variant="secondary" onClick={increment}>&gt;</Button>
        <Button variant="primary" href={videoLink} target="_blank">
          <Play size={16} className="me-2" /> צפה בפרק {episodeNumber}
        </Button>
      </div>

      <div className="mt-4">
        <Image
          src={imageSrc}
          alt={slug}
          fluid
          style={{ maxWidth: '300px' }}
          onError={(e) => (e.target.style.display = 'none')}
        />
      </div>
    </Container>
  );
};

export default SeriesPage;