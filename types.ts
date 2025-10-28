export type StoryPart = {
  text: string;
  imageUrl?: string;
  alt?: string;
};

export interface Story {
  id: number;
  title: string;
  country: string;
  content: StoryPart[];
  moral: string;
  illustrationUrl: string;
  backgroundColor: string;
  backgroundImageUrl: string;
}
