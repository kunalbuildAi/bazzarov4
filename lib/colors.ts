export const colorSwatches: Record<string, string> = {
  Black: "#14120f",
  Camel: "#b58a5c",
  Ecru: "#ded2ba",
  Navy: "#202b3d",
  Rust: "#a3502b",
  Stone: "#a99b86",
  Natural: "#cbbfa4",
  Olive: "#5c5e42",
};

export function getSwatch(color: string) {
  return colorSwatches[color] ?? "#a99b86";
}
