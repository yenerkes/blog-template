export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min read`;
}

export function tagQueryParam(tag: string): string {
  return encodeURIComponent(tag);
}