import { Grid } from "@/components/Grid/Grid";
import { PhotosGalleryItem } from "@/components/PhotosGalleryItem/PhotosGalleryItem";

export function PhotosGallery() {
  return (
    <Grid>
      {/* Елемент галереї для кожного фото */}
      <PhotosGalleryItem />
    </Grid>
  );
}
