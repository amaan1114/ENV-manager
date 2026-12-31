// The languages offered in the docs. Node.js has the SDK, the rest use the API.
export const names = ["Node.js", "Python", "Go", "Rust", "Other"];

export const slug = (name: string) => name.toLowerCase().replace(".", "");

// Shown on the home page's larger tiles: a file ending and the first command.
export const details: Record<string, [string, string]> = {
  "Node.js": [".js", "npm install"],
  Python: [".py", "pip install"],
  Go: [".go", "go get"],
  Rust: [".rs", "cargo add"],
  Other: ["{ }", "curl"],
};
