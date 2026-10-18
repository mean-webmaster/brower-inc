// Portfolio projects shown on /portfolio. Add real Brower jobs here (real photos only).
export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  category?: string;
  location?: string;
  image_url?: string;
  image_alt?: string;
  /** Extra paragraphs shown under the gallery */
  content?: string[];
  gallery: { image_url: string; image_alt?: string }[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [];
