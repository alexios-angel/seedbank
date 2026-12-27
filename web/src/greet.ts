/** Returns a greeting for this name, or for the world if there is none. */
export function greet(name: string): string {
  return `Hello, ${name.trim() || "world"}!`;
}
