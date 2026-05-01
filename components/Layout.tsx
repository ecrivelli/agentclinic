import type { ReactNode } from "react";
import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";
import styles from "./Layout.module.css";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <div className={styles.shell}>
      <Header className={styles.header} />
      <Main className={styles.main}>{children}</Main>
      <Footer className={styles.footer} />
    </div>
  );
}
