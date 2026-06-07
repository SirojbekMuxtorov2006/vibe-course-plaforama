import { auth } from "@/lib/auth/auth";

export default auth((request) => {
  const { pathname } = request.nextUrl;
  const role = request.auth?.user?.role;

  if (pathname.startsWith("/admin") && role !== "ADMIN") {
    return Response.redirect(new URL("/dashboard", request.url));
  }

  if (pathname.startsWith("/instructor") && !["INSTRUCTOR", "ADMIN"].includes(role || "")) {
    return Response.redirect(new URL("/dashboard", request.url));
  }
});

export const config = {
  matcher: ["/dashboard/:path*", "/instructor/:path*", "/admin/:path*"]
};
