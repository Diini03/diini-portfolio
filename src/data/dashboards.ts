const somaliaForecast = "/images/dashboards/somalia-displacement-forecast.webp";
const somaliaIdps = "/images/dashboards/somalia-idps-movement.webp";
const primeVideo = "/images/dashboards/prime-video.webp";
const portraitSuit = "/images/gallery/portrait-suit.webp";
const graduation = "/images/gallery/graduation.webp";

const ceilingSelfie = "/images/gallery/ceiling-selfie.webp";

export interface DashboardItem {
  id: string;
  title: string;
  image: string;
}

export const dashboards: DashboardItem[] = [
  {
    id: "somalia-displacement-forecast",
    title: "Somalia Displacement Forecast",
    image: somaliaForecast,
  },
  {
    id: "somalia-idps-movement",
    title: "Somalia IDPs Movement",
    image: somaliaIdps,
  },
  {
    id: "prime-video",
    title: "Prime Video Content",
    image: primeVideo,
  },
];

export const photos: DashboardItem[] = [
  { id: "portrait", title: "Portrait", image: portraitSuit },
  { id: "graduation", title: "Graduation day", image: graduation },
  { id: "selfie", title: "Looking up", image: ceilingSelfie },
];

