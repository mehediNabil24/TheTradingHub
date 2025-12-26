// // app/head.tsx
// export default function Head() {
//   return (
//     <>
//       <title>THE TRADING HUB</title>
//       <meta name="description" content="Website slogan" />
    
//        <link href="https://fonts.cdnfonts.com/css/termina-test" rel="stylesheet" />

       
//     </>
//   ); 
// }
// app/head.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "THE TRADING HUB",
  description: "Smart Trading, Smarter Returns",
};

export default function Head() {
  return (
    <>
      <link
        href="https://fonts.cdnfonts.com/css/termina-test"
        rel="stylesheet"
      />
    </>
  );
}
