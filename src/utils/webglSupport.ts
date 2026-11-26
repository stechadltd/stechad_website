export interface WebGLProfile {
  supported: boolean;
  isSoftwareGl: boolean;
  isMobile: boolean;
}

let cachedProfile: WebGLProfile | null = null;

export function getWebGLProfile(): WebGLProfile {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: true, isMobile: false };
  }

  const isMobile =
    window.innerWidth < 768 ||
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  if (cachedProfile) {
    return { ...cachedProfile, isMobile };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedProfile = { supported: false, isSoftwareGl: true, isMobile };
      return cachedProfile;
    }

    let isSoftwareGl = false;
    try {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      isSoftwareGl = false;
    }

    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedProfile = { supported: true, isSoftwareGl, isMobile };
    return cachedProfile;
  } catch {
    cachedProfile = { supported: false, isSoftwareGl: true, isMobile };
    return cachedProfile;
  }
}
