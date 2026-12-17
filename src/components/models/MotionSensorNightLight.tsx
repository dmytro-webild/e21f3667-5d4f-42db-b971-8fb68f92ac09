import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

type MotionSensorNightLightProps = {
  finish?: "oak" | "walnut";
};

export default function MotionSensorNightLight({ finish = "walnut" }: MotionSensorNightLightProps) {
  const woodColor = finish === "oak" ? "#c89d6c" : "#5c3a21";

  const materials = useParts(() => {
    return {
      wood: new THREE.MeshStandardMaterial({
        name: "wood",
        color: woodColor,
        roughness: 0.65,
        metalness: 0.05,
      }),
      glow: new THREE.MeshStandardMaterial({
        name: "glow",
        color: "#fff8ed",
        emissive: "#ffb547",
        emissiveIntensity: 2.2,
        roughness: 0.25,
      }),
      sensor: new THREE.MeshStandardMaterial({
        name: "sensor",
        color: "#dedede",
        roughness: 0.2,
        metalness: 0.3,
      }),
      sensorRing: new THREE.MeshStandardMaterial({
        name: "trim",
        color: "#2a2118",
        roughness: 0.5,
        metalness: 0.2,
      }),
      mount: new THREE.MeshStandardMaterial({
        name: "mount",
        color: finish === "oak" ? "#9e774d" : "#3e2716",
        roughness: 0.7,
        metalness: 0.1,
      }),
      metalAccents: new THREE.MeshStandardMaterial({
        name: "metal",
        color: "#d4af37",
        roughness: 0.3,
        metalness: 0.85,
      }),
    };
  }, [woodColor, finish]);

  const geometries = useParts(() => {
    const length = 3.2;
    const radius = 0.28;

    const woodGeo = new THREE.CylinderGeometry(radius, radius, length * 0.45, 32, 1);
    const glowGeo = new THREE.CylinderGeometry(radius * 0.98, radius * 0.98, length * 0.52, 32, 1);
    const capGeo = new THREE.CylinderGeometry(radius, radius, 0.08, 32);

    const sensorDomeGeo = new THREE.SphereGeometry(0.1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const sensorRingGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.03, 32);

    const dockDiskGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.12, 32);

    return {
      woodGeo,
      glowGeo,
      capGeo,
      sensorDomeGeo,
      sensorRingGeo,
      dockDiskGeo,
    };
  }, []);

  return (
    <group name="night-light" rotation={[0, 0, Math.PI / 6]}>
      {/* Main Light Wand */}
      <group name="part-wand">
        {/* Wooden Handle / Dock Base Section */}
        <mesh
          name="wood-handle"
          geometry={geometries.woodGeo}
          material={materials.wood}
          position={[0, -0.7, 0]}
        />
        
        {/* End Cap Bottom */}
        <mesh
          name="cap-bottom"
          geometry={geometries.capGeo}
          material={materials.metalAccents}
          position={[0, -1.43, 0]}
        />

        {/* Frosted Light Tube Section */}
        <mesh
          name="frosted-glow-tube"
          geometry={geometries.glowGeo}
          material={materials.glow}
          position={[0, 0.7, 0]}
        />

        {/* Top Cap */}
        <mesh
          name="cap-top"
          geometry={geometries.capGeo}
          material={materials.wood}
          position={[0, 1.48, 0]}
        />

        {/* Motion Sensor Unit (PIR Dome on the wood handle) */}
        <group position={[0, -0.4, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={geometries.sensorRingGeo} material={materials.sensorRing} />
          <mesh geometry={geometries.sensorDomeGeo} material={materials.sensor} position={[0, 0.01, 0]} />
        </group>
      </group>

      {/* Separate Magnetic Mount Disk Behind */}
      <group name="part-mount" position={[0, -0.7, -0.32]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh geometry={geometries.dockDiskGeo} material={materials.mount} />
      </group>
    </group>
  );
}
