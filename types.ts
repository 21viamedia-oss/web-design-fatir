export enum ScribeMode {
  VOWS = 'VOWS',
  INVITATION = 'INVITATION',
  STORY = 'STORY'
}

export interface ScribeRequest {
  mode: ScribeMode;
  names: string;
  tone: string;
  details: string;
}

export interface NavItem {
  label: string;
  id: string;
}

export interface GalleryImage {
  url: string;
  title: string;
}