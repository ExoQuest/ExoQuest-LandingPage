export type EventStatus = "past" | "upcoming";

export interface EventPoster {
  id: string;
  title: string;
  status: EventStatus;
  /** Poster image under /public. Omit for a drawn "coming soon" card. */
  image?: string;
  /** Optional details shown in the caption when provided. */
  date?: string;
  venue?: string;
  description?: string;
}

/**
 * Add new posters here: drop the image in /public/images and append an entry.
 * The strip renders whatever is in this list.
 */
export const EVENTS: EventPoster[] = [
  {
    id: "into-the-void-2",
    title: "Into the Void 2.0",
    status: "past",
    image: "/images/into-the-void-2.jpg",
  },
  {
    id: "operation-blackout",
    title: "Operation Blackout",
    status: "past",
    image: "/images/operation-blackout.jpg",
  },
  {
    id: "into-the-void-3",
    title: "Into the Void 3.0",
    status: "upcoming",
  },
];
