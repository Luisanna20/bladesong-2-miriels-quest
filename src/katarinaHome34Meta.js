window.katarinaHome34Meta = {
  left: [{
    src: "./assets/katarina_home_34/walk-ik/leftIdle-0.webp",
    width: 170, height: 240, anchorX: 85, anchorY: 234, scale: 0.3
  }],
  ...Object.fromEntries(["down", "up", "left", "right"].map(dir => [
    "walk_" + dir,
    Array.from({ length: 8 }, (_, i) => ({
      src: "./assets/katarina_home_34/walk-ik/" + dir + "-" + i + ".webp" + (dir === "left" ? "?v=belt-1" : ""),
      width: 170, height: 240, anchorX: 85, anchorY: 234, scale: 0.3
    }))
  ])),
  "down": [
    {
      "src": "./assets/katarina_home_34/frames/down-0.webp",
      "width": 170,
      "height": 240,
      "anchorX": 85,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/down-1.webp",
      "width": 170,
      "height": 240,
      "anchorX": 85,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/down-2.webp",
      "width": 170,
      "height": 240,
      "anchorX": 85,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/down-3.webp",
      "width": 170,
      "height": 240,
      "anchorX": 85,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/down-4.webp",
      "width": 170,
      "height": 240,
      "anchorX": 85,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/down-5.webp",
      "width": 170,
      "height": 240,
      "anchorX": 85,
      "anchorY": 234,
      "scale": 0.3
    }
  ],
  "right": [
    {
      "src": "./assets/katarina_home_34/frames/right-0.webp",
      "width": 172,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/right-1.webp",
      "width": 172,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/right-2.webp",
      "width": 172,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/right-3.webp",
      "width": 172,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/right-4.webp",
      "width": 172,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/right-5.webp",
      "width": 172,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    }
  ],
  "up": [
    {
      "src": "./assets/katarina_home_34/frames/up-0.webp",
      "width": 173,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/up-1.webp",
      "width": 173,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/up-2.webp",
      "width": 173,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/up-3.webp",
      "width": 173,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/up-4.webp",
      "width": 173,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/up-5.webp",
      "width": 173,
      "height": 240,
      "anchorX": 86,
      "anchorY": 234,
      "scale": 0.3
    }
  ],
  "action": [
    {
      "src": "./assets/katarina_home_34/frames/action-0.webp",
      "width": 101,
      "height": 227,
      "anchorX": 50,
      "anchorY": 218,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/action-1.webp",
      "width": 102,
      "height": 227,
      "anchorX": 48,
      "anchorY": 219,
      "scale": 0.3
    },
    {
      "src": "./assets/katarina_home_34/frames/action-2.webp",
      "width": 93,
      "height": 225,
      "anchorX": 46,
      "anchorY": 216,
      "scale": 0.3
    }
  ]
};
