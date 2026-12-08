import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTopButton from "./ScrollToTopButton";
import ExternalChatWidget from "./ExternalChatWidget";

// 헤더/푸터는 모든 페이지에 공통으로 노출되고,
// 가운데 <Outlet />에 현재 라우트에 맞는 페이지 컴포넌트가 렌더링됩니다.
function Layout() {
  // 충남벤처 수상업체 페이지는 헤더/푸터 숨김
  const { pathname } = useLocation();
  const hideLayout = pathname.startsWith("/cva-award");

  return (
    <>
      {/* <Header /> */}
      {!hideLayout && <Header />}
      <Outlet />
      {/* <Footer /> */}
      {!hideLayout && <Footer />}
      {!hideLayout && <ScrollToTopButton />}
      {!hideLayout && <ExternalChatWidget />}
    </>
  );
}

export default Layout;
