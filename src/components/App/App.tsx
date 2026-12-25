import { useState } from "react";
import { Toaster, toast } from "sonner";

import { Container } from "@/components/Container/Container";
import { Form } from "@/components/Form/Form";
import { Section } from "@/components/Section/Section";
import { Loader } from "@/components/Loader/Loader";
import { Text } from "@/components/Text/Text";
import { PhotosGallery } from "@/components/PhotosGallery/PhotosGallery";
import { Modal } from "@/components/Modal/Modal";

import { getPhotos } from "@/services/photos";
import type { Photo } from "@/types/photo";

export function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  async function handleSearch(query: string) {
    setPhotos([]);
    setIsError(false);
    setIsLoading(true);

    try {
      const data = await getPhotos(query);

      if (data.length === 0) {
        toast.error("No photos found for your request.");
      }

      setPhotos(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSelect(photo: Photo) {
    setSelectedPhoto(photo);
  }

  function handleCloseModal() {
    setSelectedPhoto(null);
  }

  return (
    <Section>
      <Container>
        <Form onSubmit={handleSearch} />

        {isLoading && <Loader />}

        {isError && <Text>Something went wrong. Please try again later.</Text>}

        {photos.length > 0 && (
          <PhotosGallery photos={photos} onSelect={handleSelect} />
        )}

        {selectedPhoto && (
          <Modal onClose={handleCloseModal}>
            <img src={selectedPhoto.src.original} alt={selectedPhoto.alt} />
          </Modal>
        )}

        <Toaster />
      </Container>
    </Section>
  );
}
