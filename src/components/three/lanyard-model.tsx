import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import {
  AdditiveBlending,
  CanvasTexture,
  DoubleSide,
  type Mesh,
  type MeshBasicMaterial,
  SRGBColorSpace,
  type Group,
} from "three";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type LanyardModelProps = {
  theme: "light" | "dark";
  reduceMotion: boolean;
};

type LanyardCardProps = {
  theme: "light" | "dark";
};

export function LanyardModel({ theme, reduceMotion }: LanyardModelProps) {
  const modelRef = useRef<Group>(null);
  const isDark = theme === "dark";
  const cardColor = isDark ? "#15162f" : "#fbfaff";
  const cardText = isDark ? "#f5f3ff" : "#191629";
  const accent = isDark ? "#c4b5fd" : "#6d28d9";
  const metal = isDark ? "#9d8bc9" : "#c8b9e8";

  useFrame((_, delta) => {
    if (!modelRef.current) return;

    if (reduceMotion) {
      modelRef.current.scale.setScalar(1);
      return;
    }

    const currentScale = modelRef.current.scale.x;
    const nextScale = Math.min(currentScale + delta * 0.7, 1);
    modelRef.current.scale.setScalar(0.82 + nextScale * 0.18);
  });

  return (
    <group ref={modelRef} scale={0.82} rotation={[0.025, -0.12, -0.055]}>
      <Strap />
      <Attachment metal={metal} />
      <CardHolder metal={metal}>
        <IdentityCard
          accent={accent}
          cardColor={cardColor}
          cardText={cardText}
          isDark={isDark}
        />
      </CardHolder>
    </group>
  );
}

export function LanyardCard({ theme }: LanyardCardProps) {
  const isDark = theme === "dark";
  const cardColor = isDark ? "#15162f" : "#fbfaff";
  const cardText = isDark ? "#f5f3ff" : "#191629";
  const accent = isDark ? "#c4b5fd" : "#6d28d9";
  const metal = isDark ? "#9d8bc9" : "#c8b9e8";

  return (
    <group>
      <group position={[0, 1.38, 0]}>
        <Attachment metal={metal} />
      </group>
      <CardHolder position={[0, 0, 0]} metal={metal}>
        <IdentityCard
          accent={accent}
          cardColor={cardColor}
          cardText={cardText}
          isDark={isDark}
        />
      </CardHolder>
    </group>
  );
}

function Strap() {
  return (
    <group position={[0, 0.82, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.28, 1.8, 0.065]} />
        <meshStandardMaterial
          color="#25164e"
          roughness={0.86}
          metalness={0.04}
        />
      </mesh>
      <mesh position={[0, 0, 0.037]}>
        <planeGeometry args={[0.045, 1.68]} />
        <meshStandardMaterial
          color="#a78bfa"
          roughness={0.8}
          transparent
          opacity={0.42}
        />
      </mesh>
      <mesh position={[-0.09, 0, 0.037]}>
        <planeGeometry args={[0.012, 1.68]} />
        <meshStandardMaterial
          color="#ddd6fe"
          roughness={0.9}
          transparent
          opacity={0.28}
        />
      </mesh>
      {Array.from({ length: 9 }, (_, index) => (
        <mesh
          key={index}
          position={[0, -0.72 + index * 0.18, 0.039]}
        >
          <planeGeometry args={[0.23, 0.008]} />
          <meshBasicMaterial color="#ddd6fe" transparent opacity={0.16} />
        </mesh>
      ))}
    </group>
  );
}

function Attachment({ metal }: { metal: string }) {
  return (
    <group position={[0, -0.1, 0]}>
      <RoundedBox args={[0.43, 0.16, 0.16]} radius={0.045} smoothness={3} castShadow>
        <meshStandardMaterial color={metal} metalness={0.88} roughness={0.24} />
      </RoundedBox>
      <mesh position={[0, -0.22, 0]} rotation={[0, 0, 0]} castShadow>
        <torusGeometry args={[0.14, 0.035, 12, 32]} />
        <meshStandardMaterial color={metal} metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

function CardHolder({
  metal,
  children,
  position = [0, -1.08, 0],
}: {
  metal: string;
  children: ReactNode;
  position?: [number, number, number];
}) {
  return (
    <group position={position}>
      <RoundedBox
        args={[1.86, 2.42, 0.14]}
        radius={0.14}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={metal}
          metalness={0.94}
          roughness={0.16}
          clearcoat={0.7}
          clearcoatRoughness={0.12}
          iridescence={0.28}
          iridescenceIOR={1.32}
          iridescenceThicknessMinimum={80}
          iridescenceThicknessMaximum={260}
        />
      </RoundedBox>
      {children}
    </group>
  );
}

function IdentityCard({
  accent,
  cardColor,
  cardText,
  isDark,
}: {
  accent: string;
  cardColor: string;
  cardText: string;
  isDark: boolean;
}) {
  return (
    <group position={[0, 0, 0.02]}>
      <RoundedBox
        args={[1.76, 2.32, 0.13]}
        radius={0.13}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={cardColor}
          metalness={0.08}
          roughness={isDark ? 0.38 : 0.48}
          clearcoat={0.18}
          clearcoatRoughness={0.25}
        />
      </RoundedBox>

      <CardSurface
        accent={accent}
        cardColor={cardColor}
        cardText={cardText}
        isDark={isDark}
      />
      <HolographicReflection isDark={isDark} />

      <mesh position={[0, 0, -0.084]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.64, 2.2]} />
        <meshPhysicalMaterial
          color={isDark ? "#101124" : "#f0eef8"}
          metalness={0.04}
          roughness={0.5}
          side={DoubleSide}
        />
      </mesh>

    </group>
  );
}

function HolographicReflection({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<MeshBasicMaterial>(null);
  const reduceMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (!meshRef.current || !materialRef.current) return;

    if (reduceMotion) {
      meshRef.current.position.x = 0;
      materialRef.current.opacity = 0.018;
      return;
    }

    meshRef.current.position.x = Math.sin(clock.elapsedTime * 0.34) * 0.52;
    materialRef.current.opacity = 0.018 + (Math.sin(clock.elapsedTime * 0.5) + 1) * 0.008;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0.112]}>
      <planeGeometry args={[0.3, 2.16]} />
      <meshBasicMaterial
        ref={materialRef}
        color={isDark ? "#ddd6fe" : "#8b5cf6"}
        transparent
        opacity={0.018}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function CardSurface({
  accent,
  cardColor,
  cardText,
  isDark,
}: {
  accent: string;
  cardColor: string;
  cardText: string;
  isDark: boolean;
}) {
  const styleRef = useRef({ accent, cardColor, cardText, isDark });
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [texture] = useState(() =>
    createInitialCardTexture({ accent, cardColor, cardText, isDark }),
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(
    texture?.image as HTMLCanvasElement | null,
  );
  const textureRef = useRef<CanvasTexture | null>(texture);

  useEffect(() => {
    if (!texture || !canvasRef.current) return;

    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => {
      imageRef.current = image;
      drawCardCanvas(canvasRef.current!, styleRef.current, image);
      texture.needsUpdate = true;
    };
    image.onerror = () => {
      imageRef.current = null;
      drawCardCanvas(canvasRef.current!, styleRef.current, null);
      texture.needsUpdate = true;
    };
    image.src = "/images/tica-rbg.png";

    return () => {
      image.onload = null;
      image.onerror = null;
      texture.dispose();
    };
  }, [texture]);

  useEffect(() => {
    styleRef.current = { accent, cardColor, cardText, isDark };

    if (!canvasRef.current || !textureRef.current) return;
    drawCardCanvas(canvasRef.current, styleRef.current, imageRef.current);
    textureRef.current.needsUpdate = true;
  }, [accent, cardColor, cardText, isDark]);

  if (!texture) return null;

  return (
    <mesh position={[0, 0, 0.092]}>
      <planeGeometry args={[1.64, 2.2]} />
      <meshBasicMaterial map={texture} side={DoubleSide} />
    </mesh>
  );
}

type CardTextureStyle = {
  accent: string;
  cardColor: string;
  cardText: string;
  isDark: boolean;
};

function createInitialCardTexture(style: CardTextureStyle): CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 720;
  drawCardCanvas(canvas, style, null);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function drawCardCanvas(
  canvas: HTMLCanvasElement,
  { accent, cardColor, cardText, isDark }: CardTextureStyle,
  portrait: HTMLImageElement | null,
) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const backgroundGradient = context.createLinearGradient(0, 0, 512, 720);
  backgroundGradient.addColorStop(0, isDark ? "#0b1022" : "#fbfaff");
  backgroundGradient.addColorStop(0.5, isDark ? "#1b1740" : "#f1edff");
  backgroundGradient.addColorStop(1, isDark ? "#080a18" : "#e8e1fb");
  context.fillStyle = backgroundGradient;
  context.fillRect(0, 0, 512, 720);

  const halo = context.createRadialGradient(256, 300, 20, 256, 300, 300);
  halo.addColorStop(0, isDark ? "rgba(196,181,253,0.22)" : "rgba(255,255,255,0.72)");
  halo.addColorStop(0.48, isDark ? "rgba(139,92,246,0.12)" : "rgba(196,181,253,0.24)");
  halo.addColorStop(1, "rgba(0,0,0,0)");
  context.fillStyle = halo;
  context.fillRect(0, 0, 512, 720);

  context.save();
  context.globalAlpha = 0.1;
  context.strokeStyle = accent;
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(-40, 520);
  context.bezierCurveTo(100, 400, 170, 520, 300, 410);
  context.bezierCurveTo(390, 335, 460, 390, 550, 260);
  context.stroke();
  context.beginPath();
  context.moveTo(-30, 570);
  context.bezierCurveTo(120, 445, 190, 560, 315, 450);
  context.bezierCurveTo(405, 370, 470, 425, 545, 300);
  context.stroke();
  context.restore();

  const portraitFrame = { x: 13, y: 36, width: 486, height: 648, radius: 30 };
  drawRoundedRect(context, portraitFrame);
  context.save();
  context.clip();

  if (portrait) {
    const scale = Math.max(
      portraitFrame.width / portrait.naturalWidth,
      portraitFrame.height / portrait.naturalHeight,
    );
    const portraitWidth = portrait.naturalWidth * scale;
    const portraitHeight = portrait.naturalHeight * scale;
    context.drawImage(
      portrait,
      portraitFrame.x + (portraitFrame.width - portraitWidth) / 2,
      portraitFrame.y,
      portraitWidth,
      portraitHeight,
    );
  } else {
    context.fillStyle = cardColor;
    context.fillRect(
      portraitFrame.x,
      portraitFrame.y,
      portraitFrame.width,
      portraitFrame.height,
    );
  }

  const portraitFade = context.createLinearGradient(
    0,
    portraitFrame.y + portraitFrame.height * 0.64,
    0,
    portraitFrame.y + portraitFrame.height,
  );
  portraitFade.addColorStop(0, "rgba(0,0,0,0)");
  portraitFade.addColorStop(
    1,
    isDark ? "rgba(8,10,24,0.82)" : "rgba(232,225,251,0.76)",
  );
  context.fillStyle = portraitFade;
  context.fillRect(
    portraitFrame.x,
    portraitFrame.y,
    portraitFrame.width,
    portraitFrame.height,
  );

  context.restore();

  context.fillStyle = cardText;
  context.font = "700 58px Arial, sans-serif";
  context.letterSpacing = "-3px";
  context.fillText("Tika.", 48, 638);

  const innerBorder = context.createLinearGradient(0, 0, 512, 720);
  innerBorder.addColorStop(0, `${accent}aa`);
  innerBorder.addColorStop(0.5, isDark ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.9)");
  innerBorder.addColorStop(1, `${accent}55`);
  context.strokeStyle = innerBorder;
  context.lineWidth = 2;
  drawRoundedRect(context, { x: 8, y: 8, width: 496, height: 704, radius: 34 });
  context.stroke();
}

function drawRoundedRect(
  context: CanvasRenderingContext2D,
  { x, y, width, height, radius }: {
    x: number;
    y: number;
    width: number;
    height: number;
    radius: number;
  },
) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}
