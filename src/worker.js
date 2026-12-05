
const APP_NAME = "VEXORA AI";
const APP_VERSION = "1.0.0";

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Cache-Control": "no-store"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...SECURITY_HEADERS
    }
  });
}

function errorResponse(message, status = 400) {
  return json({
    success: false,
    error: {
      message,
      status
    }
  }, status);
}

function successResponse(data = {}) {
  return json({
    success: true,
    data,
    timestamp: new Date().toISOString()
  });
}

async function handleApi(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        ...SECURITY_HEADERS,
        "Allow": "GET, POST, OPTIONS"
      }
    });
  }

  if (path === "/api/health") {
    if (request.method !== "GET") {
      return errorResponse("Method not allowed", 405);
    }

    return successResponse({
      app: APP_NAME,
      version: APP_VERSION,
      status: "online",
      environment: env.ENVIRONMENT || "production",
      features: {
        api: true,
        staticAssets: Boolean(env.ASSETS),
        videoProcessing: false,
        aiClipping: false,
        externalDownloads: false
      }
    });
  }

  if (path === "/api/version") {
    if (request.method !== "GET") {
      return errorResponse("Method not allowed", 405);
    }

    return successResponse({
      name: APP_NAME,
      version: APP_VERSION
    });
  }

  if (path.startsWith("/api/")) {
    return errorResponse("API endpoint not found", 404);
  }

  return null;
}

export default {
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);

      if (url.pathname.startsWith("/api/")) {
        const response = await handleApi(request, env);

        if (response) {
          return response;
        }
      }

      if (!env.ASSETS) {
        return errorResponse(
          "Static assets binding is not configured",
          503
        );
      }

      const assetResponse = await env.ASSETS.fetch(request);

      const headers = new Headers(assetResponse.headers);

      for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
        headers.set(key, value);
      }

      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers
      });
    } catch (error) {
      console.error("VEXORA AI Worker error:", error);

      return errorResponse(
        "Internal server error",
        500
      );
    }
  }
};
