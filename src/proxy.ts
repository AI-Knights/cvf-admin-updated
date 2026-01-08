import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
const getCookie = (request: NextRequest, name: string): string | undefined => {
  return request.cookies.get(name)?.value;
};

const ADMIN_ROUTES = ["/admin-dashboard"];
const AUTH_ROUTES = [
  "/",
  "/forgot-password",
  "/otp",
  "/reset-password",
  "/update-package",
];

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  let accessToken: string | undefined = getCookie(request, "accessToken");
  let refreshToken: string | undefined = getCookie(request, "refreshToken");
  let userJson = getCookie(request, "user");

  let user: any = null;
  if (userJson) {
    try {
      user = JSON.parse(userJson);
    } catch {
      user = null;
    }
  }

  let response = NextResponse.next();
  const isProd = process.env.NODE_ENV === "production";
  if (!accessToken && refreshToken) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/token/refresh/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refresh: refreshToken }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        accessToken = data.accessToken || data.access;
        const newRefreshToken =
          data.refreshToken || data.refresh || refreshToken;
        const updatedUser = data.user || user;
        //@ts-ignore
        // Set cookies
        response.cookies.set("accessToken", accessToken, {
          path: "/",
          secure: isProd,
          sameSite: "lax",
          httpOnly: false,
        });
        response.cookies.set("refreshToken", newRefreshToken, {
          path: "/",
          secure: isProd,
          sameSite: "lax",
          httpOnly: false,
        });
        response.cookies.set("user", JSON.stringify(updatedUser), {
          path: "/",
          secure: isProd,
          sameSite: "lax",
          httpOnly: false,
        });

        //@ts-ignore
        request.cookies.set("accessToken", accessToken);
        request.cookies.set("refreshToken", newRefreshToken);
        request.cookies.set("user", JSON.stringify(updatedUser));

        user = updatedUser;
      } else {
        response = NextResponse.redirect(new URL("/", request.url));
        response.cookies.delete("accessToken");
        response.cookies.delete("refreshToken");
        response.cookies.delete("user");
        return response;
      }
    } catch (err) {
      console.error("Refresh failed:", err);
      response = NextResponse.redirect(new URL("/", request.url));
      response.cookies.delete("accessToken");
      response.cookies.delete("refreshToken");
      response.cookies.delete("user");
      return response;
    }
  }

  const isLoggedIn = !!accessToken && !!user;

  if (isLoggedIn && AUTH_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL("/admin-dashboard", request.url));
  }

  if (pathname.startsWith("/admin-dashboard")) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/",
    "/admin-dashboard/:path*",
    "/forgot-password",
    "/otp",
    "/reset-password",
    "/update-package",
  ],
};
