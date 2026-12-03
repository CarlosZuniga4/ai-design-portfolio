(() => {
  const canvas = document.querySelector("#face-canvas");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const spriteSheet = new Image();
  const columns = 6;
  const rows = 3;
  const maximumFaces = 20;
  const faces = [];

  spriteSheet.src = "assets/cartoon-faces.png";

  function randomFace() {
    return Math.floor(Math.random() * columns * rows);
  }

  function faceSize() {
    const cssWidth = canvas.getBoundingClientRect().width;
    return Math.max(40, cssWidth * 0.05);
  }

  function clamp(value, minimum, maximum) {
    return Math.min(Math.max(value, minimum), maximum);
  }

  function facesOverlap(x, y, bounds, size) {
    const minimumDistance = size * 1.12 + 6;

    return faces.some((face) => {
      const horizontalDistance = (face.x - x) * bounds.width;
      const verticalDistance = (face.y - y) * bounds.height;
      return Math.hypot(horizontalDistance, verticalDistance) < minimumDistance;
    });
  }

  function findOpenPosition(clientX, clientY, bounds, size) {
    const halfX = size / (2 * bounds.width);
    const halfY = size / (2 * bounds.height);
    const desiredX = clamp((clientX - bounds.left) / bounds.width, halfX, 1 - halfX);
    const desiredY = clamp((clientY - bounds.top) / bounds.height, halfY, 1 - halfY);

    if (!facesOverlap(desiredX, desiredY, bounds, size)) {
      return { x: desiredX, y: desiredY };
    }

    const step = size * 1.18 + 8;
    for (let ring = 1; ring <= 8; ring += 1) {
      const points = Math.max(12, ring * 10);

      for (let point = 0; point < points; point += 1) {
        const angle = (point / points) * Math.PI * 2;
        const x = clamp(
          desiredX + (Math.cos(angle) * step * ring) / bounds.width,
          halfX,
          1 - halfX,
        );
        const y = clamp(
          desiredY + (Math.sin(angle) * step * ring) / bounds.height,
          halfY,
          1 - halfY,
        );

        if (!facesOverlap(x, y, bounds, size)) return { x, y };
      }
    }

    return null;
  }

  function draw() {
    if (!spriteSheet.complete || !spriteSheet.naturalWidth) return;

    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const targetWidth = Math.round(bounds.width * pixelRatio);
    const targetHeight = Math.round(bounds.height * pixelRatio);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, bounds.width, bounds.height);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    const spriteWidth = spriteSheet.naturalWidth / columns;
    const spriteHeight = spriteSheet.naturalHeight / rows;
    const size = faceSize();

    for (const face of faces) {
      const sourceX = (face.sprite % columns) * spriteWidth;
      const sourceY = Math.floor(face.sprite / columns) * spriteHeight;
      const x = clamp(face.x * bounds.width - size / 2, 0, bounds.width - size);
      const y = clamp(face.y * bounds.height - size / 2, 0, bounds.height - size);

      context.drawImage(
        spriteSheet,
        sourceX,
        sourceY,
        spriteWidth,
        spriteHeight,
        x,
        y,
        size,
        size,
      );
    }
  }

  function addFace(clientX, clientY) {
    const bounds = canvas.getBoundingClientRect();
    const size = faceSize();
    const position = findOpenPosition(clientX, clientY, bounds, size);

    if (!position) return;

    faces.push({ ...position, sprite: randomFace() });

    if (faces.length > maximumFaces) faces.shift();
    draw();
  }

  function addInitialFaces() {
    const bounds = canvas.getBoundingClientRect();
    const size = faceSize();

    for (let index = 0; index < 3; index += 1) {
      for (let attempt = 0; attempt < 50; attempt += 1) {
        const x = 0.12 + Math.random() * 0.76;
        const y = 0.16 + Math.random() * 0.68;

        if (!facesOverlap(x, y, bounds, size)) {
          faces.push({ x, y, sprite: randomFace() });
          break;
        }
      }
    }
  }

  canvas.addEventListener("pointerdown", (event) => {
    addFace(event.clientX, event.clientY);
  });

  const resizeObserver = new ResizeObserver(draw);
  resizeObserver.observe(canvas);

  spriteSheet.addEventListener("load", () => {
    addInitialFaces();
    draw();
  });
})();
