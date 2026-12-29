"use client";

import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  type RapierRigidBody,
  useSphericalJoint,
} from "@react-three/rapier";
import { useFrame } from "@react-three/fiber";
import {
  RigidBodyType,
} from "@dimforge/rapier3d-compat";
import type { ThreeEvent } from "@react-three/fiber";
import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Plane,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
} from "three";
import {
  createRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";
import { LanyardCard } from "@/components/three/lanyard-model";

const ROPE_SEGMENTS = 6;
const SEGMENT_SPACING = 0.4;
const ANCHOR_POSITION: [number, number, number] = [0, 2.5, 0];
const CARD_POSITION: [number, number, number] = [0, -1.08, 0];
const MAX_DRAG_SPEED = 3.5;

type BodyRef = { current: RapierRigidBody | null };

type LanyardPhysicsProps = {
  theme: "light" | "dark";
  reduceMotion: boolean;
  onInteracted: () => void;
};

export function LanyardPhysics({
  theme,
  reduceMotion,
  onInteracted,
}: LanyardPhysicsProps) {
  const anchorRef = useRef<RapierRigidBody>(null);
  const cardRef = useRef<RapierRigidBody>(null);
  const ropeRefs = useMemo<BodyRef[]>(
    () =>
      Array.from(
        { length: ROPE_SEGMENTS },
        () => createRef<RapierRigidBody>() as BodyRef,
      ),
    [],
  );
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => () => setCursor("default"), []);

  return (
    <Physics
      gravity={[0, -3.5, 0]}
      timeStep={1 / 60}
      interpolate
      numSolverIterations={8}
      allowedLinearError={0.001}
    >
      <RigidBody
        ref={anchorRef}
        type="fixed"
        position={ANCHOR_POSITION}
        colliders={false}
      >
        <BallCollider args={[0.06]} />
      </RigidBody>

      {ropeRefs.map((ref, index) => (
        <RigidBody
          key={`rope-${index}`}
          ref={ref}
          type="dynamic"
          position={[0, ANCHOR_POSITION[1] - 0.3 - index * SEGMENT_SPACING, 0]}
          colliders={false}
          linearDamping={reduceMotion ? 2.8 : 2.2}
          angularDamping={reduceMotion ? 4 : 3.2}
          canSleep
          gravityScale={0.8}
        >
          <BallCollider args={[0.095]} />
        </RigidBody>
      ))}

      <RigidBody
        ref={cardRef}
        type="dynamic"
        position={CARD_POSITION}
        colliders={false}
        linearDamping={reduceMotion ? 1.8 : 1.25}
        angularDamping={reduceMotion ? 2.6 : 1.8}
        canSleep
        ccd
      >
        <CuboidCollider args={[0.9, 1.18, 0.1]} restitution={0.05} friction={0.7} />
        <group
          onPointerOver={() => setCursor("grab")}
          onPointerOut={() => {
            if (!isDragging) setCursor("default");
          }}
          onPointerDown={(event) => {
            event.stopPropagation();
            startDrag(event, cardRef, setIsDragging, onInteracted);
          }}
          onPointerMove={(event) => {
            if (!isDragging) return;
            moveDrag(event, cardRef);
          }}
          onPointerUp={(event) => {
            event.stopPropagation();
            endDrag(event, cardRef, setIsDragging);
          }}
          onPointerCancel={(event) => {
            event.stopPropagation();
            endDrag(event, cardRef, setIsDragging);
          }}
          onLostPointerCapture={(event) => {
            event.stopPropagation();
            endDrag(event, cardRef, setIsDragging);
          }}
        >
          <LanyardCard theme={theme} />
        </group>
      </RigidBody>

      <SphericalConstraint
        body1={anchorRef}
        body2={ropeRefs[0]}
        anchor1={[0, -0.1, 0]}
        anchor2={[0, 0.2, 0]}
      />
      {ropeRefs.slice(0, -1).map((ref, index) => (
        <SphericalConstraint
          key={`joint-${index}`}
          body1={ref}
          body2={ropeRefs[index + 1]}
          anchor1={[0, -0.2, 0]}
          anchor2={[0, 0.2, 0]}
        />
      ))}
      <SphericalConstraint
        body1={ropeRefs[ROPE_SEGMENTS - 1]}
        body2={cardRef}
        anchor1={[0, -0.2, 0]}
        anchor2={[0, 1.08, 0]}
      />

      <RibbonStrap
        anchorRef={anchorRef}
        ropeRefs={ropeRefs}
        cardRef={cardRef}
        theme={theme}
      />

    </Physics>
  );
}

function SphericalConstraint({
  body1,
  body2,
  anchor1,
  anchor2,
}: {
  body1: BodyRef;
  body2: BodyRef;
  anchor1: [number, number, number];
  anchor2: [number, number, number];
}) {
  const [anchor1X, anchor1Y, anchor1Z] = anchor1;
  const [anchor2X, anchor2Y, anchor2Z] = anchor2;

  useSphericalJoint(
    body1 as RefObject<RapierRigidBody>,
    body2 as RefObject<RapierRigidBody>,
    useMemo(
      () =>
        [
          new Vector3(anchor1X, anchor1Y, anchor1Z),
          new Vector3(anchor2X, anchor2Y, anchor2Z),
        ] as const,
      [anchor1X, anchor1Y, anchor1Z, anchor2X, anchor2Y, anchor2Z],
    ),
  );

  return null;
}

function RibbonStrap({
  anchorRef,
  ropeRefs,
  cardRef,
  theme,
}: {
  anchorRef: BodyRef;
  ropeRefs: BodyRef[];
  cardRef: BodyRef;
  theme: "light" | "dark";
}) {
  const path = useRef(
    Array.from({ length: ROPE_SEGMENTS + 2 }, () => new Vector3()),
  );
  const geometry = useMemo(() => createRibbonGeometry(ROPE_SEGMENTS + 2), []);
  const materialColor = theme === "dark" ? "#25164e" : "#332064";
  const strapTexture = useMemo(() => createStrapTexture(theme), [theme]);

  useEffect(
    () => () => {
      geometry.dispose();
      strapTexture.dispose();
    },
    [geometry, strapTexture],
  );

  useFrame(() => {
    const anchor = anchorRef.current;
    const card = cardRef.current;
    if (!anchor || !card) return;

    const points = path.current;
    setPointFromBody(points[0], anchor);

    ropeRefs.forEach((ref, index) => {
      if (ref.current) setPointFromBody(points[index + 1], ref.current);
    });

    const cardTranslation = card.translation();
    points[points.length - 1].set(
      cardTranslation.x,
      cardTranslation.y + 1.08,
      cardTranslation.z + 0.015,
    );

    updateRibbonGeometry(geometry, points, 0.13);
  });

  return (
    <mesh geometry={geometry} frustumCulled={false}>
      <meshStandardMaterial
        color={materialColor}
        map={strapTexture}
        roughness={0.86}
        metalness={0.03}
        side={DoubleSide}
      />
    </mesh>
  );
}

function setPointFromBody(point: Vector3, body: RapierRigidBody) {
  const translation = body.translation();
  point.set(translation.x, translation.y, translation.z);
}

function createRibbonGeometry(pointCount: number) {
  const geometry = new BufferGeometry();
  const positions = new Float32Array(pointCount * 2 * 3);
  const uvs = new Float32Array(pointCount * 2 * 2);
  const indices: number[] = [];

  for (let index = 0; index < pointCount - 1; index += 1) {
    const left = index * 2;
    const right = left + 1;
    const nextLeft = (index + 1) * 2;
    const nextRight = nextLeft + 1;
    indices.push(left, right, nextRight, left, nextRight, nextLeft);

    const v = index / (pointCount - 1);
    uvs[left * 2] = 0;
    uvs[left * 2 + 1] = v;
    uvs[right * 2] = 1;
    uvs[right * 2 + 1] = v;
  }
  const last = pointCount - 1;
  uvs[last * 2 * 2] = 0;
  uvs[last * 2 * 2 + 1] = 1;
  uvs[(last * 2 + 1) * 2] = 1;
  uvs[(last * 2 + 1) * 2 + 1] = 1;

  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createStrapTexture(theme: "light" | "dark") {
  if (typeof document === "undefined") return new CanvasTexture();

  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 512;
  const context = canvas.getContext("2d");

  if (!context) {
    return new CanvasTexture(canvas);
  }

  const isDark = theme === "dark";
  context.fillStyle = isDark ? "#25164e" : "#332064";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = isDark ? "rgba(237,233,254,0.72)" : "rgba(237,233,254,0.62)";
  context.font = "600 19px Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.letterSpacing = "2px";

  for (let row = 32; row < canvas.height; row += 64) {
    context.fillText("TICA • TICA • TICA", canvas.width / 2, row);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function updateRibbonGeometry(
  geometry: BufferGeometry,
  points: Vector3[],
  width: number,
) {
  const position = geometry.getAttribute("position") as BufferAttribute;
  points.forEach((point, index) => {
    const previous = points[Math.max(index - 1, 0)];
    const next = points[Math.min(index + 1, points.length - 1)];

    ribbonTangent.subVectors(next, previous).normalize();
    ribbonNormal.set(-ribbonTangent.y, ribbonTangent.x, 0).normalize();
    if (!Number.isFinite(ribbonNormal.x)) ribbonNormal.set(1, 0, 0);

    ribbonLeft.copy(point).addScaledVector(ribbonNormal, width / 2);
    ribbonRight.copy(point).addScaledVector(ribbonNormal, -width / 2);

    position.setXYZ(index * 2, ribbonLeft.x, ribbonLeft.y, ribbonLeft.z);
    position.setXYZ(index * 2 + 1, ribbonRight.x, ribbonRight.y, ribbonRight.z);
  });

  position.needsUpdate = true;
  geometry.computeVertexNormals();
}

const ribbonTangent = new Vector3();
const ribbonNormal = new Vector3();
const ribbonLeft = new Vector3();
const ribbonRight = new Vector3();

const dragPlane = new Plane(new Vector3(0, 0, 1), 0);
const dragPoint = new Vector3();
const dragOffset = new Vector3();
const previousDragPoint = new Vector3();
const dragVelocity = new Vector3();
let previousDragTime = 0;

function startDrag(
  event: ThreeEvent<PointerEvent>,
  cardRef: BodyRef,
  setDragging: (value: boolean) => void,
  onInteracted: () => void,
) {
  const body = cardRef.current;
  if (!body) return;

  event.nativeEvent.preventDefault();
  const target = event.target as unknown as PointerCaptureTarget | null;
  target?.setPointerCapture?.(event.pointerId);
  body.wakeUp();
  body.setBodyType(RigidBodyType.KinematicPositionBased, true);

  if (event.ray.intersectPlane(dragPlane, dragPoint)) {
    const translation = body.translation();
    dragOffset.set(
      translation.x - dragPoint.x,
      translation.y - dragPoint.y,
      translation.z - dragPoint.z,
    );
    previousDragPoint.copy(dragPoint);
    dragVelocity.set(0, 0, 0);
  }

  previousDragTime = performance.now();
  setCursor("grabbing");
  setDragging(true);
  onInteracted();
}

function moveDrag(event: ThreeEvent<PointerEvent>, cardRef: BodyRef) {
  const body = cardRef.current;
  if (!body || !event.ray.intersectPlane(dragPlane, dragPoint)) return;

  const x = clamp(dragPoint.x + dragOffset.x, -1.45, 1.45);
  const y = clamp(dragPoint.y + dragOffset.y, -2.05, 0.35);
  const now = performance.now();
  const delta = Math.max((now - previousDragTime) / 1000, 1 / 120);
  dragVelocity.set(
    (x - previousDragPoint.x) / delta,
    (y - previousDragPoint.y) / delta,
    0,
  );
  dragVelocity.clampLength(0, MAX_DRAG_SPEED);
  body.setNextKinematicTranslation({ x, y, z: 0 });
  previousDragPoint.set(x, y, 0);
  previousDragTime = now;
}

function endDrag(
  event: ThreeEvent<PointerEvent>,
  cardRef: BodyRef,
  setDragging: (value: boolean) => void,
) {
  const body = cardRef.current;
  if (!body) return;

  const target = event.target as unknown as PointerCaptureTarget | null;
  target?.releasePointerCapture?.(event.pointerId);
  body.setBodyType(RigidBodyType.Dynamic, true);
  body.setLinvel({ x: dragVelocity.x, y: dragVelocity.y, z: 0 }, true);
  body.setAngvel({ x: 0, y: 0, z: 0 }, true);
  setCursor("grab");
  setDragging(false);
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function setCursor(cursor: "default" | "grab" | "grabbing") {
  if (typeof document !== "undefined") {
    document.body.style.cursor = cursor;
  }
}

type PointerCaptureTarget = {
  setPointerCapture?: (pointerId: number) => void;
  releasePointerCapture?: (pointerId: number) => void;
};
