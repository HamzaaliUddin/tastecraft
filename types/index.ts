export type MenuCategoryId =
  | "starters"
  | "mains"
  | "desserts"
  | "drinks";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategoryId;
  tags?: ItemTag[];
  isChefSpecial?: boolean;
}

export type ItemTag = "vegetarian" | "vegan" | "spicy" | "gluten-free" | "new";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ReservationFormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  notes: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  hours: { day: string; open: string }[];
  social: { label: string; href: string }[];
  nav: NavLink[];
  mapEmbedSrc: string;
}
