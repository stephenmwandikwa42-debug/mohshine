/** Messages between the admin editor and the page shown inside it. */
export type FromPage =
  | { type: "page"; path: string; texts: { original: string; value: string }[] }
  | { type: "text"; original: string; value: string }
  | { type: "photo"; key: string; src: string; alt: string }
  | { type: "nothing" };

export type ToPage = { type: "mode"; editing: boolean } | { type: "refresh" };
