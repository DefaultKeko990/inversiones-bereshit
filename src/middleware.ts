import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};

export function middleware(req: NextRequest) {
  const adminUser = process.env.ADMIN_USER;
  const adminPassword = process.env.ADMIN_PASSWORD;

  // Si aún no configuras las variables en el entorno, bloqueamos por seguridad
  if (!adminUser || !adminPassword) {
    return new NextResponse(
      "Acceso protegido: faltan ADMIN_USER y ADMIN_PASSWORD en el servidor.",
      { status: 500 },
    );
  }

  const authHeader = req.headers.get("authorization");

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(" ");
    if (scheme === "Basic" && encoded) {
      try {
        const decoded = atob(encoded);
        const separatorIndex = decoded.indexOf(":");
        if (separatorIndex !== -1) {
          const user = decoded.slice(0, separatorIndex);
          const pass = decoded.slice(separatorIndex + 1);

          if (user === adminUser && pass === adminPassword) {
            return NextResponse.next();
          }
        }
      } catch {
        // Encabezado inválido -> seguimos al 401
      }
    }
  }

  return new NextResponse("Acceso restringido", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Inversiones Bereshit Admin"',
    },
  });
}
