"use client";

import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-10">
      <h1 className="text-4xl font-bold mb-12 drop-shadow-lg">
        Welcome to 3D Projects
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        <Link href="/camerafollow">
          <div className="bg-gray-800 rounded-2xl p-6 hover:scale-105 hover:shadow-2xl transition transform cursor-pointer text-center">
            <Image
              src="/cube.png"
              alt="Cube"
              width={200}
              height={150}
              className="mx-auto rounded-lg"
            />
            <p className="mt-4 text-lg font-semibold">Cube</p>
          </div>
        </Link>

        <Link href="/3dhouse">
          <div className="bg-gray-800 rounded-2xl p-6 hover:scale-105 hover:shadow-2xl transition transform cursor-pointer text-center">
            <Image
              src="/3dhouse.png"
              alt="3D House"
              width={200}
              height={150}
              className="mx-auto rounded-lg"
            />
            <p className="mt-4 text-lg font-semibold">3D House</p>
          </div>
        </Link>

        <Link href="/glob">
          <div className="bg-gray-800 rounded-2xl p-6 hover:scale-105 hover:shadow-2xl transition transform cursor-pointer text-center">
            <Image
              src="/glob.png"
              alt="Globe"
              width={200}
              height={150}
              className="mx-auto rounded-lg"
            />
            <p className="mt-4 text-lg font-semibold">Globe</p>
          </div>
        </Link>

        <Link href="/useframe">
          <div className="bg-gray-800 rounded-2xl p-6 hover:scale-105 hover:shadow-2xl transition transform cursor-pointer text-center">
            <Image
              src="/rotation.png"
              alt="Rotation"
              width={200}
              height={150}
              className="mx-auto rounded-lg"
            />
            <p className="mt-4 text-lg font-semibold">Rotation</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
