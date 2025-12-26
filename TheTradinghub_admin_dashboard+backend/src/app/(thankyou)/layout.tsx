"use client";

import { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="h-screen">
      {/* Make this container take full height and be scrollable */}
      <div className="h-full overflow-y-auto">{children}</div>
    </div>
  );
};

export default Layout;
