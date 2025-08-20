import React from "react";
import Image from "next/image";
import coffee2 from "./images/coffee2.jpg";
import coffee3 from "./images/coffee3.jpg";

export default function HomePage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl text-center font-bold text-amber-800">
        SAU-Coffee Cafe
      </h1>
      <h3 className="text-2xl text-center text-amber-800">
        ร้านกาแฟยินดีต้อนรับ
      </h3>
      <hr className="my-5 mx-10" />
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis iusto
        veniam perferendis quaerat iure repudiandae dolore, maxime, quas eaque
        vero magni quisquam laudantium ipsum, et voluptatum tenetur eius
        officiis ad.
      </p>
      <hr className="my-5 mx-10" />
      <Image
        src="/coffee1.jpg"
        alt="cafe"
        width={400}
        height={400}
        className="mx-auto"
      />
      <div className="flex my-5 gap-7 justify-center">
        <Image src={coffee2} alt="cafe2" width={200} height={200} />
        <Image
          src={
            "https://cdn.pixabay.com/photo/2020/01/31/07/50/coffee-bean-4807379_640.jpg"
          }
          alt="cafe3"
          width={200}
          height={200}
        />
      </div>
    </div>
  );
}
