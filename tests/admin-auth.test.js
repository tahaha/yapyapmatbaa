// WP-14: admin girişi ve GitHub token denetimi.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createPasswordRecord, verifyPasswordRecord } from '../src/lib/passwordHash.js';
import { adminSessionKey, logoutAdmin, verifyAdminCredentials } from '../src/config/admin.js';
import { getGitHubSettings, readRepoFile, saveGitHubSettings, writeRepoFile } from '../src/lib/githubClient.js';

const FAKE_TOKEN = 'github_pat_TEST_ONLY_not_a_real_token_123';

function memoryStorage() {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    clear: () => map.clear(),
    dump: () => [...map.values()].join('\n'),
  };
}

function jsonResponse(status, body) {
  return { ok: status >= 200 && status < 300, status, json: async () => body };
}

async function sha256Hex(text) {
  const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

let local;
let session;

beforeEach(() => {
  local = memoryStorage();
  session = memoryStorage();
  vi.stubGlobal('localStorage', local);
  vi.stubGlobal('sessionStorage', session);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('şifre kontrolü (passwordHash)', () => {
  it('PBKDF2 kaydında doğru şifreyi kabul eder, yanlışı reddeder', async () => {
    const record = await createPasswordRecord('DogruSifre123');
    expect(record.algorithm).toBe('PBKDF2-SHA256');
    expect(await verifyPasswordRecord('DogruSifre123', record)).toBe(true);
    expect(await verifyPasswordRecord('YanlisSifre123', record)).toBe(false);
    expect(await verifyPasswordRecord('', record)).toBe(false);
  });

  it('eski SHA-256 kaydını doğrular', async () => {
    const record = { algorithm: 'SHA-256', hash: await sha256Hex('EskiSifre1') };
    expect(await verifyPasswordRecord('EskiSifre1', record)).toBe(true);
    expect(await verifyPasswordRecord('eskisifre1', record)).toBe(false);
  });

  it('bozuk ya da bilinmeyen kayıtları reddeder', async () => {
    expect(await verifyPasswordRecord('x', null)).toBe(false);
    expect(await verifyPasswordRecord('x', { algorithm: 'MD5', hash: 'abc' })).toBe(false);
  });
});

describe('admin girişi (verifyAdminCredentials)', () => {
  let record;
  beforeEach(async () => {
    record = await createPasswordRecord('PanelSifre42');
  });

  function stubConfig(config, ok = true) {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok, status: ok ? 200 : 404, json: async () => config })));
  }

  it('doğru kullanıcı adı ve şifreyle girişe izin verir', async () => {
    stubConfig({ username: 'admin', password: record });
    expect(await verifyAdminCredentials('admin', 'PanelSifre42')).toBe(true);
  });

  it('yanlış şifreyle girişe izin vermez', async () => {
    stubConfig({ username: 'admin', password: record });
    expect(await verifyAdminCredentials('admin', 'BaskaSifre42')).toBe(false);
  });

  it('yanlış kullanıcı adıyla girişe izin vermez', async () => {
    stubConfig({ username: 'admin', password: record });
    expect(await verifyAdminCredentials('yonetici', 'PanelSifre42')).toBe(false);
  });

  it('admin-config.json okunamazsa girişe izin vermez', async () => {
    stubConfig(null, false);
    expect(await verifyAdminCredentials('admin', 'PanelSifre42')).toBe(false);
  });
});

describe('GitHub yazma: token yokken ya da geçersizken', () => {
  it('token yoksa hata verir ve GitHub’a hiç istek atmaz', async () => {
    saveGitHubSettings({ owner: 'tahaha', repo: 'yapyapmatbaa', branch: 'main', token: '' });
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await expect(writeRepoFile('public/site-data.json', '{}\n', 'test')).rejects.toThrow(/baglanti/i);
    await expect(readRepoFile('public/admin-config.json')).rejects.toThrow(/baglanti/i);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('token geçersizse (401) hata verir ve dosya yazmaz', async () => {
    saveGitHubSettings({ owner: 'tahaha', repo: 'yapyapmatbaa', branch: 'main', token: FAKE_TOKEN });
    const fetchMock = vi.fn(async () => jsonResponse(401, { message: 'Bad credentials' }));
    vi.stubGlobal('fetch', fetchMock);

    const error = await writeRepoFile('public/site-data.json', '{}\n', 'test').catch((e) => e);
    expect(error).toBeInstanceOf(Error);
    expect(error.message).toMatch(/Token gecersiz/);
    expect(error.message).not.toContain(FAKE_TOKEN);
    expect(fetchMock.mock.calls.some(([, options]) => options?.method === 'PUT')).toBe(false);
  });
});

describe('token sızmaz', () => {
  it('token sadece Authorization başlığında gider; commit içeriğine ve mesajına girmez', async () => {
    saveGitHubSettings({ owner: 'tahaha', repo: 'yapyapmatbaa', branch: 'main', token: FAKE_TOKEN });
    const fetchMock = vi.fn(async (url, options = {}) => {
      if (options.method === 'PUT') return jsonResponse(200, { commit: { sha: 'abc', html_url: 'https://example.test' } });
      return jsonResponse(404, { message: 'Not Found' });
    });
    vi.stubGlobal('fetch', fetchMock);

    await writeRepoFile('public/site-data.json', '{"a":1}\n', 'Site verileri yayinlandi');

    const put = fetchMock.mock.calls.find(([, options]) => options?.method === 'PUT');
    expect(put).toBeDefined();
    const [url, options] = put;
    expect(url).not.toContain(FAKE_TOKEN);
    expect(options.body).not.toContain(FAKE_TOKEN);
    const body = JSON.parse(options.body);
    expect(Buffer.from(body.content, 'base64').toString('utf8')).not.toContain(FAKE_TOKEN);
    expect(options.headers.Authorization).toBe(`Bearer ${FAKE_TOKEN}`);
  });

  it('başarılı ve hatalı yazmada token konsola (log) yazılmaz', async () => {
    const methods = ['log', 'info', 'warn', 'error', 'debug'];
    const spies = methods.map((method) => vi.spyOn(console, method).mockImplementation(() => {}));
    saveGitHubSettings({ owner: 'tahaha', repo: 'yapyapmatbaa', branch: 'main', token: FAKE_TOKEN });

    vi.stubGlobal('fetch', vi.fn(async (url, options = {}) => {
      if (options.method === 'PUT') return jsonResponse(200, { commit: { sha: 'abc' } });
      return jsonResponse(404, { message: 'Not Found' });
    }));
    await writeRepoFile('public/site-data.json', '{}\n', 'test');

    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse(401, { message: 'Bad credentials' })));
    await writeRepoFile('public/site-data.json', '{}\n', 'test').catch(() => {});

    const logged = spies.flatMap((spy) => spy.mock.calls.flat()).map(String).join('\n');
    expect(logged).not.toContain(FAKE_TOKEN);
    spies.forEach((spy) => spy.mockRestore());
  });
});

describe('çıkış (logoutAdmin)', () => {
  it('oturumu kapatır ve token’ı tarayıcıdan siler, repo ayarlarını korur', () => {
    session.setItem(adminSessionKey, 'authenticated');
    saveGitHubSettings({ owner: 'tahaha', repo: 'yapyapmatbaa', branch: 'main', token: FAKE_TOKEN });

    logoutAdmin();

    expect(session.getItem(adminSessionKey)).toBeNull();
    expect(getGitHubSettings().token).toBe('');
    expect(local.dump()).not.toContain(FAKE_TOKEN);
    expect(getGitHubSettings().repo).toBe('yapyapmatbaa');
  });

  it('localStorage yazılamazsa (kota dolu, gizli mod) yine de token’ı siler ve hata fırlatmaz', () => {
    session.setItem(adminSessionKey, 'authenticated');
    saveGitHubSettings({ owner: 'tahaha', repo: 'yapyapmatbaa', branch: 'main', token: FAKE_TOKEN });
    local.setItem = () => { throw new Error('QuotaExceededError'); };

    expect(() => logoutAdmin()).not.toThrow();
    expect(session.getItem(adminSessionKey)).toBeNull();
    expect(local.dump()).not.toContain(FAKE_TOKEN);
  });
});
