export interface VolunteerSignup {
  linkUrl: string | null;
}

export interface ContentSectionData {
  id: string;
  sectionTitle: string | null;
  sectionText: string | null;
  sectionImage: {
    id: string;
    imagelink: string | null;
    image: {
      url: string;
      alt: string | null;
      width: number | null;
      height: number | null;
    } | null;
  }[];
}

export type AboutSection = ContentSectionData;

export interface ProjectGroup {
  projectName: string;
  projectDescription: string;
  projectIconUrl?: {
    url: string;
  };
  projectImage?: {
    url: string;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: any;
}

export interface CarouselImage {
  url: string;
}

export interface ResearchData {
  volunteerHoursByYear: {
    year: number;
    hours: number;
  }[];
  savedCo2InTons: number;
  numberOfVolunteers: number;
  totalVoluntaryHours: number;
}

export interface VolunteerQuote {
  id: string;
  quote?: string;
  author?: string;
}

export interface CategoryItem {
  id: string;
  label: string;
  value: number;
  color: string;
}

export interface PieChartData {
  chartData: CategoryItem[];
}
