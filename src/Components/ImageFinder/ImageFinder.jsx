import React, { useState } from 'react';
import { Container } from './ImageFinder.styled';
import { Searchbar } from './Searchbar/Searchbar';
import { ImageGallery } from './ImageGallery/ImageGallery';
import { Loader } from './Loader/Loader';
import { LoadMore } from './Button/Button';
import Modal from 'shared/components/Modal/Modal';
import ErrorBoundary from 'shared/components/ErrorBoundary/ErrorBoundary';
import useImageSearch from './useImageSearch';

// Функциональный компонент — вся логика в кастомном хуке useImageSearch.
// Модалка теперь общая (shared/components/Modal), контент — <img> в children.

const ImageFinder = () => {
  const { images, isLoading, error, search, loadMore } = useImageSearch();
  const [largeImage, setLargeImage] = useState('');

  const openModal = url => setLargeImage(url);
  const closeModal = () => setLargeImage('');

  const canLoadMore = images.length >= 12;

  return (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <Container>
        <Searchbar onSubmit={search} />
        {error}
        <ImageGallery items={images} getItemClick={openModal} />
        {isLoading && <Loader />}
        {canLoadMore && <LoadMore onLoadMore={loadMore} disabled={isLoading} />}
        {largeImage && (
          <Modal onClose={closeModal}>
            <img
              src={largeImage}
              alt=""
              style={{ maxWidth: '100%', display: 'block' }}
            />
          </Modal>
        )}
      </Container>
    </ErrorBoundary>
  );
};

export default ImageFinder;
