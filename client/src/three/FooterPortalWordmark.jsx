import {
  MeshPortalMaterial,
  OrthographicCamera,
  PerspectiveCamera,
} from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import WORDMARK_DATA from "@/data/footerWordmarkGlyphs.json";

const GLYPH_SCALE = 1 / 250;
const WORDMARK_WORLD_W = WORDMARK_DATA.totalAdvance * GLYPH_SCALE;
const WORDMARK_WORLD_H =
  (WORDMARK_DATA.maxY - WORDMARK_DATA.minY) * GLYPH_SCALE;

function svgPathToShapePath(d) {
  const path = new THREE.ShapePath();
  const tokens =
    d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g) || [];
  let i = 0;
  let cmd = "";
  let cx = 0;
  let cy = 0;
  let sx = 0;
  let sy = 0;
  const num = () => Number.parseFloat(tokens[i++]);

  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i])) {
      cmd = tokens[i++];
    }
    if (cmd === "M") {
      cx = num();
      cy = num();
      sx = cx;
      sy = cy;
      path.moveTo(cx, cy);
      cmd = "L";
    } else if (cmd === "L") {
      cx = num();
      cy = num();
      path.lineTo(cx, cy);
    } else if (cmd === "H") {
      cx = num();
      path.lineTo(cx, cy);
    } else if (cmd === "V") {
      cy = num();
      path.lineTo(cx, cy);
    } else if (cmd === "C") {
      const x1 = num();
      const y1 = num();
      const x2 = num();
      const y2 = num();
      cx = num();
      cy = num();
      path.bezierCurveTo(x1, y1, x2, y2, cx, cy);
    } else if (cmd === "Z") {
      path.lineTo(sx, sy);
      cx = sx;
      cy = sy;
    }
  }
  return path;
}

function buildStaticWordmarkGeometry() {
  const cx = WORDMARK_DATA.totalAdvance * 0.5 * GLYPH_SCALE;
  const cy = (WORDMARK_DATA.minY + WORDMARK_DATA.maxY) * 0.5 * GLYPH_SCALE;
  const parts = [];

  for (const glyph of WORDMARK_DATA.glyphs) {
    const sp = svgPathToShapePath(glyph.d);
    const shapes = sp.toShapes(false);
    const geom = new THREE.ShapeGeometry(shapes, 36);
    geom.scale(GLYPH_SCALE, GLYPH_SCALE, 1);
    geom.translate(glyph.x * GLYPH_SCALE - cx, -cy, 0);
    parts.push(geom);
  }

  const merged = mergeGeometries(parts, false);
  for (const part of parts) {
    part.dispose();
  }
  merged.computeBoundingBox();
  merged.computeBoundingSphere();
  return merged;
}

function useSvgPlaneTexture(
  src,
  { width, height, repeatX = 1, repeatY = 1, offsetX = 0, offsetY = 0 },
) {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let disposed = false;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (disposed) return;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      tex.offset.set(offsetX, offsetY);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      tex.needsUpdate = true;
      setTexture(tex);
    };
    img.src = src;

    return () => {
      disposed = true;
    };
  }, [src, width, height, repeatX, repeatY, offsetX, offsetY]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  return texture;
}

function useWordmarkShadowTexture() {
  const texture = useMemo(() => {
    const pad = 40;
    const worldWUnits = WORDMARK_DATA.totalAdvance + pad * 2;
    const worldHUnits = WORDMARK_DATA.maxY - WORDMARK_DATA.minY + pad * 2;

    const texW = 2800;
    const texH = Math.round((texW * worldHUnits) / worldWUnits);
    const scale = texW / worldWUnits;

    const canvas = document.createElement("canvas");
    canvas.width = texW;
    canvas.height = texH;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      const glyphsPath = new Path2D();
      for (const glyph of WORDMARK_DATA.glyphs) {
        const gp = new Path2D(glyph.d);
        glyphsPath.addPath(gp, new DOMMatrix().translate(glyph.x, 0));
      }

      const invertedPath = new Path2D();
      invertedPath.rect(-400, -400, worldWUnits + 800, worldHUnits + 800);
      invertedPath.addPath(glyphsPath);

      ctx.save();
      ctx.translate(pad * scale, (WORDMARK_DATA.maxY + pad) * scale);
      ctx.scale(scale, -scale);

      // Clip strictly to exact glyph silhouettes so zero shadow leaks onto footer background
      ctx.clip(glyphsPath, "evenodd");

      // 1. Deep soft cavity shadow cast inward from top-left aperture walls
      ctx.fillStyle = "#031008";
      ctx.shadowColor = "rgba(3, 14, 7, 0.72)";
      ctx.shadowBlur = 20;
      ctx.shadowOffsetX = 15;
      ctx.shadowOffsetY = 0;
      ctx.fill(invertedPath, "evenodd");

      // 2. Crisp recessed wall-thickness bevel hugging every serif, stem, and counter hole
      ctx.shadowColor = "rgba(2, 12, 6, 0.88)";
      ctx.shadowBlur = 5;
      ctx.shadowOffsetX = 5;
      ctx.shadowOffsetY = 5;
      ctx.fill(invertedPath, "evenodd");

      // 3. Subtle lower-right inner edge catchlight for physical cutout definition
      ctx.fillStyle = "#fdedf0";
      ctx.shadowColor = "rgba(253, 237, 240, 0.34)";
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = -2;
      ctx.shadowOffsetY = -3;
      ctx.fill(invertedPath, "evenodd");

      ctx.restore();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    tex.needsUpdate = true;

    return {
      texture: tex,
      planeW: worldWUnits * GLYPH_SCALE,
      planeH: worldHUnits * GLYPH_SCALE,
    };
  }, []);

  useEffect(() => {
    return () => {
      texture.texture.dispose();
    };
  }, [texture]);

  return texture;
}

function OrthoWordmarkFit() {
  const size = useThree((state) => state.size);
  const fitZoom = useMemo(() => {
    if (!size.width || !size.height) return 60;
    const zoomX = (size.width * 0.96) / WORDMARK_WORLD_W;
    const zoomY = (size.height * 0.92) / WORDMARK_WORLD_H;
    return Math.min(zoomX, zoomY);
  }, [size.width, size.height]);

  return (
    <OrthographicCamera
      makeDefault
      position={[0, 0, 10]}
      zoom={fitZoom}
      near={0.1}
      far={50}
    />
  );
}

function PortalCameraRig({ pointerRef, reducedMotion }) {
  const lookTarget = useMemo(() => new THREE.Vector3(0, 0, -5), []);

  useFrame((state, delta) => {
    const cam = state.camera;
    const px = reducedMotion ? 0 : (pointerRef.current?.x ?? 0);
    const py = reducedMotion ? 0 : (pointerRef.current?.y ?? 0);

    const targetX = px * 2.05;
    const targetY = -py * 0.78;
    const alpha = 1 - Math.exp(-5.0 * Math.min(delta, 0.05));

    cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetX, alpha);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetY, alpha);
    cam.position.z = 5.4;

    lookTarget.set(cam.position.x * 0.12, cam.position.y * 0.12, -5.2);
    cam.lookAt(lookTarget);
  });

  return null;
}

function Layered2DArtworkPlanes() {
  const bgTex = useSvgPlaneTexture("/textures/footer-engraving.svg", {
    width: 1440,
    height: 960,
    repeatX: 20.4,
    repeatY: 6.2,
    offsetX: 0,
    offsetY: 0,
  });

  const midTex = useSvgPlaneTexture("/textures/footer-2d-mid.svg", {
    width: 1440,
    height: 960,
    repeatX: 17.9,
    repeatY: 5.6,
    offsetX: 0.34,
    offsetY: 0.18,
  });

  const fgTex = useSvgPlaneTexture("/textures/footer-3d-fg.svg", {
    width: 1680,
    height: 1040,
    repeatX: 15.7,
    repeatY: 4.8,
    offsetX: 0.12,
    offsetY: 0.08,
  });

  return (
    <group>
      {/* Far 2D base botanical engraving sheet (oversized so extreme corner panning never hits plane edges) */}
      <mesh position={[0, 0, -6.8]}>
        <planeGeometry args={[120, 36]} />
        {bgTex ? (
          <meshBasicMaterial
            map={bgTex}
            color="#ffaebe"
            toneMapped={false}
            fog={false}
          />
        ) : (
          <meshBasicMaterial color="#e599a7" toneMapped={false} fog={false} />
        )}
      </mesh>

      {/* Midground transparent 2D botanical leaves & astrolabes */}
      {midTex && (
        <mesh position={[0, 0, -3.6]} renderOrder={1}>
          <planeGeometry args={[96, 30]} />
          <meshBasicMaterial
            map={midTex}
            transparent
            depthWrite={false}
            toneMapped={false}
            fog={false}
          />
        </mesh>
      )}

      {/* Foreground transparent 2D ink foliage & highlight filaments */}
      {fgTex && (
        <mesh position={[0, 0, -1.35]} renderOrder={2}>
          <planeGeometry args={[72, 22]} />
          <meshBasicMaterial
            map={fgTex}
            transparent
            depthWrite={false}
            toneMapped={false}
            fog={false}
          />
        </mesh>
      )}
    </group>
  );
}

function PortalSceneContent({ pointerRef, reducedMotion }) {
  const staticGeometry = useMemo(() => buildStaticWordmarkGeometry(), []);
  const cutoutInnerShadow = useWordmarkShadowTexture();

  useEffect(() => {
    return () => {
      staticGeometry.dispose();
    };
  }, [staticGeometry]);

  return (
    <>
      <OrthoWordmarkFit />

      {/* Outer CH. SIVA silhouette stays 100% static at z = 0 */}
      <mesh geometry={staticGeometry} position={[0, 0, 0]}>
        <MeshPortalMaterial worldUnits={false} resolution={512} blur={0}>
          <PerspectiveCamera
            makeDefault
            fov={34}
            position={[0, 0, 5.4]}
            near={0.1}
            far={40}
          />
          <PortalCameraRig
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
          />

          <color attach="background" args={["#e69aa8"]} />

          <Layered2DArtworkPlanes />
        </MeshPortalMaterial>
      </mesh>

      {/* Static per-letter inner bevel & ambient-occlusion shadow clipped cleanly inside CH. SIVA */}
      <mesh position={[0, 0, 0.02]} renderOrder={4}>
        <planeGeometry
          args={[cutoutInnerShadow.planeW, cutoutInnerShadow.planeH]}
        />
        <meshBasicMaterial
          map={cutoutInnerShadow.texture}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}

class PortalCanvasBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function FooterPortalWordmark({ pointerRef, reducedMotion }) {
  const staticFallback = (
    <p className="footer_wm-fallback" aria-hidden="true">
      CH. SIVA
    </p>
  );

  return (
    <div className="footer_wm-canvas-wrap">
      <PortalCanvasBoundary fallback={staticFallback}>
        <Canvas
          orthographic
          flat
          dpr={[1, 2]}
          camera={{ position: [0, 0, 10], zoom: 60, near: 0.1, far: 50 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent" }}
        >
          <PortalSceneContent
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </PortalCanvasBoundary>
    </div>
  );
}
