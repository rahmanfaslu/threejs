"use client";

import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Welcome to 3D Projects</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "30px" }}>
        
        <Link href="/camerafollow">
          <div>
            <Image src="/cube.png" alt="Cube" width={200} height={150} />
            <p>Cube</p>
          </div>
        </Link>

        <Link href="/3dhouse">
          <div>
            <Image src="/3dhouse.png" alt="3D House" width={200} height={150} />
            <p>3D House</p>
          </div>
        </Link>

        <Link href="/glob">
          <div>
            <Image src="/glob.png" alt="Globe" width={200} height={150} />
            <p>Globe</p>
          </div>
        </Link>

        <Link href="/useframe">
          <div>
            <Image src="/rotation.png" alt="Rotation" width={200} height={150} />
            <p>Rotation</p>
          </div>
        </Link>

      </div>
    </div>
  );
}
