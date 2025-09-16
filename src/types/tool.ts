export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  downloadUrl: string;
  imageUrl?: string;
  tags: string[];
  isPopular?: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}