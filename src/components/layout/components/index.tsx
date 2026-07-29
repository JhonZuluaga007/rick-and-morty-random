import type { ReactNode } from "react";
import { Main } from "./elements";
import Navbar from "./navbar";

export interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => (
  <>
    <Navbar />
    <Main>{children}</Main>
  </>
);

export default Layout;
