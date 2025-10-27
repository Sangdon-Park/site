export interface LogoRequest {
  gameName: string;
  atmosphere: string;
  genre: string;
  dimension: '2D' | '3D';
  stylization: 'Minimalist' | 'Stylized' | 'Ornate';
  designElements: string;
}