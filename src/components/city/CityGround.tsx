export function CityGround() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[200, 200]} />
      <meshStandardMaterial
        color="#d4d9e0"
        roughness={0.9}
        metalness={0}
      />
    </mesh>
  );
}
