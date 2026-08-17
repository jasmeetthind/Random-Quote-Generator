/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#161F29",
          panel: "#1F2A37",
          line: "#33414F",
        },
        ivory: "#EDE6D6",
        slate: "#8CA0B3",
        brass: {
          DEFAULT: "#C9A24B",
          dim: "#8C7233",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        grain: "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%222%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.05%22/></svg>')",
      },
      keyframes: {
        flip: {
          "0%": { transform: "rotateX(0deg)", opacity: "1" },
          "45%": { transform: "rotateX(90deg)", opacity: "0.3" },
          "55%": { transform: "rotateX(90deg)", opacity: "0.3" },
          "100%": { transform: "rotateX(0deg)", opacity: "1" },
        },
      },
      animation: {
        flip: "flip 0.6s ease-in-out",
      },
    },
  },
  plugins: [],
};
