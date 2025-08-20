import React from "react";
import { Itim, Kanit } from "next/font/google";
import localFont from "next/font/local";

const Sov_helo = localFont({
  src: "./../fonts/SOVhelo.ttf",
});

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

const itim = Itim({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Page() {
  return (
    <div>
      <h1 className="text-4xl text-center font-bold text-amber-800">
        About Page
      </h1>
      <h3 className={itim.className}>เกี่ยวกับเรา</h3>
      <hr />
      <p className={Sov_helo.className}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
        quasi praesentium aliquam culpa aut deleniti ad necessitatibus
        reprehenderit totam, illum ipsam soluta accusamus quisquam cumque quae
        corporis sint. Aut, consectetur!
      </p>
    </div>
  );
}
