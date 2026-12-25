import type { Photo } from "@/types/photo";
import { GridItem } from "@/components/GridItem/GridItem";
import styles from "./PhotosGalleryItem.module.css";

type PhotosGalleryItemProps = {
  photo: Photo;
  onSelect: (photo: Photo) => void;
};

export function PhotosGalleryItem({ photo, onSelect }: PhotosGalleryItemProps) {
  const { avg_color, alt, src } = photo;

  return (
    <GridItem>
      <div
        className={styles.thumb}
        style={{
          backgroundColor: avg_color ?? "transparent",
          borderColor: avg_color ?? "transparent",
        }}
      >
        <img src={src.large} alt={alt} onClick={() => onSelect(photo)} />
      </div>
    </GridItem>
  );
}
