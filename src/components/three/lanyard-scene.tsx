import { ContactShadows } from "@react-three/drei";
import { LanyardPhysics } from "@/components/three/lanyard-physics";

type LanyardSceneProps = {
  theme: "light" | "dark";
  reduceMotion: boolean;
  onInteracted: () => void;
};

export function LanyardScene({
  theme,
  reduceMotion,
  onInteracted,
}: LanyardSceneProps) {
  return (
    <>
      <ambientLight intensity={theme === "dark" ? 0.62 : 1.05} />
      <directionalLight
        position={[3.5, 4.5, 4]}
        intensity={theme === "dark" ? 2.1 : 1.7}
        color={theme === "dark" ? "#c4b5fd" : "#ffffff"}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />
      <directionalLight
        position={[-3, 1.5, 2]}
        intensity={theme === "dark" ? 1.4 : 0.8}
        color={theme === "dark" ? "#60a5fa" : "#ddd6fe"}
      />
      <pointLight
        position={[0, -1, 3]}
        intensity={theme === "dark" ? 1.1 : 0.45}
        color={theme === "dark" ? "#8b5cf6" : "#ffffff"}
        distance={7}
      />

      <LanyardPhysics
        theme={theme}
        reduceMotion={reduceMotion}
        onInteracted={onInteracted}
      />

      <ContactShadows
        position={[0, -2.5, 0]}
        opacity={theme === "dark" ? 0.28 : 0.16}
        scale={3.5}
        blur={2.4}
        far={3.8}
      />
    </>
  );
}
