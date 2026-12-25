export type Photo = {
  id: number;
  avg_color: string | null;
  alt: string;
  src: {
    large: string;
    original: string;
  };
};
