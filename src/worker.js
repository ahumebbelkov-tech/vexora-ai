
const APP_NAME = "VEXORA AI";
const APP_VERSION = "2.0.0";

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Cross-Origin-Resource-Policy": "same-origin"
};

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store"
};

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      ...JSON_HEADERS,
      ...extraHeaders
    }
  });
}

function getTimestamp() {
  return new Date().toISOString();
}

function getRuntimeStatus(env) {
  return {
    application: APP_NAME,
    version: APP_VERSION,
    environment: env.ENVIRONMENT || "production",
    status: "online",
    timestamp: getTimestamp()
  };
}

function getFeatureStatus() {
  return {
    videoUpload: true,
    localPreview: true,
    projectHistory: true,
    subtitles: false,
    aiClipping: false,
    externalDownloads: false,
    videoRendering: false,
    cloudStorage: false
  };
}

function getApiRoutes() {
  return [
    {
      method: "GET",
      path: "/api/health",
      description: "Check API availability"
    },
    {
      method: "GET",
      path: "/api/version",
      description: "Get application version"
    },
    {
      method: "GET",
      path: "/api/status",
      description: "Get application status"
    },
    {
      method: "GET",
      path: "/api/features",
      description: "Get available features"
    }
  ];
}

function applySecurityHeaders(response) {
  const headers = new Headers(response.headers);

  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

function handleOptions(request) {
  const origin = request.headers.get("Origin");

  const headers = {
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };

  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return new Response(null, {
    status: 204,
    headers
  });
}

async function handleApi(request, env) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse({
      success: false,
      error: {
        code: "METHOD_NOT_ALLOWED",
        message: "This API endpoint only accepts GET requests."
      }
    }, 405, {
      Allow: "GET, HEAD, OPTIONS"
    });
  }

  if (pathname === "/api/health") {
    return jsonResponse({
      success: true,
      message: "VEXORA AI API is operational.",
      ...getRuntimeStatus(env)
    });
  }

  if (pathname === "/api/version") {
    return jsonResponse({
      success: true,
      name: APP_NAME,
      version: APP_VERSION,
      environment: env.ENVIRONMENT || "production"
    });
  }

  if (pathname === "/api/status") {
    return jsonResponse({
      success: true,
      ...getRuntimeStatus(env),
      features: getFeatureStatus()
    });
  }

  if (pathname === "/api/features") {
    return jsonResponse({
      success: true,
      features: getFeatureStatus()
    });
  }

  if (pathname.startsWith("/api/")) {
    return jsonResponse({
      success: false,
      error: {
        code: "NOT_FOUND",
        message: "API endpoint not found."
      },
      availableRoutes: getApiRoutes()
    }, 404);
  }

  return null;
}

async function serveAssets(request, env) {
  if (!env.ASSETS) {
    return jsonResponse({
      success: false,
      error: {
        code: "ASSETS_NOT_CONFIGURED",
        message: "Static assets binding is not configured."
      }
    }, 500);
  }

  return env.ASSETS.fetch(request);
}

export default {
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);

      if (request.method === "OPTIONS") {
        return applySecurityHeaders(handleOptions(request));
      }

      if (url.pathname.startsWith("/api/")) {
        const response = await handleApi(request, env);

        if (response) {
          return applySecurityHeaders(response);
        }
      }

      if (request.method !== "GET" && request.method !== "HEAD") {
        return applySecurityHeaders(
          jsonResponse({
            success: false,
            error: {
              code: "METHOD_NOT_ALLOWED",
              message: "Method not supported."
            }
          }, 405)
        );
      }

      const assetResponse = await serveAssets(request, env);

      return applySecurityHeaders(assetResponse);
    } catch (error) {
      console.error("VEXORA AI Worker error:", error);

      return applySecurityHeaders(
        jsonResponse({
          success: false,
          error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "An unexpected server error occurred."
          }
        }, 500)
      );
    }
  }
};
