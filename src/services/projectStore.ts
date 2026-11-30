import { INITIAL_BUDGET_STATE } from '../data/budgetSpec';
import { ViewerConfig } from '../types/architecture';
import { SiteProject } from '../types/project';

const LOCAL_STORAGE_KEY = 'naettang3d_projects_v1';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '') || '';
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || '';

export const isCloudDbEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export function createDefaultHwahyeonProject(initialConfig: ViewerConfig): SiteProject {
  return {
    id: 'hwahyeon-510-3',
    name: '포천 화현리 510-3 (기본 실측)',
    address: '경기도 포천시 화현면 화현리 510-3',
    region: '경기도 포천 · 북부 (중부1지역)',
    latitude: 37.88,
    totalPyeong: 300,
    siteShape: 'hwahyeon510',
    roadSide: 'north',
    hasExistingNongmak: true,
    config: initialConfig,
    budgetState: INITIAL_BUDGET_STATE,
    updatedAt: new Date().toISOString(),
    isDefault: true,
  };
}

function readLocalProjects(): SiteProject[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalProjects(projects: SiteProject[]) {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // ignore storage quota errors
  }
}

interface SupabaseRow {
  id: string;
  name: string;
  address: string;
  region: string;
  latitude: number;
  total_pyeong: number;
  site_shape: SiteProject['siteShape'];
  road_side: SiteProject['roadSide'];
  has_existing_nongmak: boolean;
  config: ViewerConfig;
  budget_state: SiteProject['budgetState'];
  updated_at: string;
}

function rowToProject(r: SupabaseRow): SiteProject {
  return {
    id: r.id,
    name: r.name,
    address: r.address || '',
    region: r.region || '경기도 포천 · 북부 (중부1지역)',
    latitude: r.latitude || 37.88,
    totalPyeong: r.total_pyeong || 300,
    siteShape: r.site_shape || 'rectangle',
    roadSide: r.road_side || 'north',
    hasExistingNongmak: Boolean(r.has_existing_nongmak),
    config: r.config,
    budgetState: r.budget_state,
    updatedAt: r.updated_at,
  };
}

function projectToRow(p: SiteProject): SupabaseRow {
  return {
    id: p.id,
    name: p.name,
    address: p.address,
    region: p.region,
    latitude: p.latitude,
    total_pyeong: p.totalPyeong,
    site_shape: p.siteShape,
    road_side: p.roadSide,
    has_existing_nongmak: p.hasExistingNongmak,
    config: p.config,
    budget_state: p.budgetState,
    updated_at: new Date().toISOString(),
  };
}

export async function listProjects(defaultProject: SiteProject): Promise<SiteProject[]> {
  const local = readLocalProjects();
  if (!isCloudDbEnabled) {
    const hasDefault = local.some((p) => p.id === defaultProject.id);
    return hasDefault ? local : [defaultProject, ...local];
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_projects?select=*&order=updated_at.desc`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
    });
    if (!res.ok) throw new Error('Supabase fetch failed');
    const rows: SupabaseRow[] = await res.json();
    const remote = rows.map(rowToProject);
    const hasDefault = remote.some((p) => p.id === defaultProject.id);
    return hasDefault ? remote : [defaultProject, ...remote];
  } catch {
    const hasDefault = local.some((p) => p.id === defaultProject.id);
    return hasDefault ? local : [defaultProject, ...local];
  }
}

export async function saveProject(project: SiteProject): Promise<{ savedToCloud: boolean; project: SiteProject }> {
  const stamped: SiteProject = { ...project, updatedAt: new Date().toISOString() };

  // Always update local cache immediately for instant UX
  const local = readLocalProjects();
  const idx = local.findIndex((p) => p.id === stamped.id);
  const nextLocal = idx >= 0 ? local.map((p, i) => (i === idx ? stamped : p)) : [stamped, ...local];
  writeLocalProjects(nextLocal);

  if (!isCloudDbEnabled) {
    return { savedToCloud: false, project: stamped };
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_projects`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify(projectToRow(stamped)),
    });
    return { savedToCloud: res.ok, project: stamped };
  } catch {
    return { savedToCloud: false, project: stamped };
  }
}

export async function deleteProject(projectId: string): Promise<void> {
  const local = readLocalProjects().filter((p) => p.id !== projectId);
  writeLocalProjects(local);

  if (!isCloudDbEnabled) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/site_projects?id=eq.${encodeURIComponent(projectId)}`, {
      method: 'DELETE',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
    });
  } catch {
    // ignore network failure
  }
}

export async function fetchProjectById(projectId: string): Promise<SiteProject | null> {
  if (isCloudDbEnabled) {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/site_projects?id=eq.${encodeURIComponent(projectId)}&select=*`,
        {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
        }
      );
      if (res.ok) {
        const rows: SupabaseRow[] = await res.json();
        if (rows.length > 0) return rowToProject(rows[0]);
      }
    } catch {
      // fall through to local
    }
  }
  return readLocalProjects().find((p) => p.id === projectId) || null;
}

/** Encode a compact project snapshot into a URL-safe string for zero-backend KakaoTalk sharing */
export function buildShareUrl(project: SiteProject, easyMode = false): string {
  const url = new URL(window.location.href);
  url.search = '';
  if (easyMode) {
    url.searchParams.set('easy', '1');
  }
  if (isCloudDbEnabled) {
    url.searchParams.set('project', project.id);
    return url.toString();
  }
  try {
    const json = JSON.stringify(project);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    url.searchParams.set('p', b64);
    return url.toString();
  } catch {
    return url.toString();
  }
}

export function parseSharedProjectFromUrl(): SiteProject | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('p');
    if (!encoded) return null;
    const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as SiteProject;
    if (parsed && parsed.id && parsed.config && parsed.budgetState) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}
