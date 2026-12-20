import zlib from 'node:zlib';

export const CUBISM_CORE_FILENAME = 'live2dcubismcore.min.js';
export const CUBISM_OFFICIAL_DOWNLOAD_URL = 'https://www.live2d.com/en/sdk/download/web/';
export const CUBISM_CORE_MAX_BYTES = 10 * 1024 * 1024;

const EOCD_SIGNATURE = 0x06054b50;
const CENTRAL_HEADER_SIGNATURE = 0x02014b50;
const LOCAL_HEADER_SIGNATURE = 0x04034b50;

/**
 * 校验 buffer 是否为合理的 Live2D Cubism Core 运行时脚本。
 */
export function validateCubismCoreBuffer(buf: Buffer): boolean {
  if (!Buffer.isBuffer(buf) || buf.length < 1024 || buf.length > CUBISM_CORE_MAX_BYTES) {
    return false;
  }
  const text = buf.toString('utf8');
  return text.includes('Live2DCubismCore');
}

function isSafeCoreEntryName(entryName: string): boolean {
  const normalized = entryName.replace(/\\/g, '/');
  if (!normalized || normalized.endsWith('/')) return false;
  if (normalized.startsWith('/') || /^[A-Za-z]:/.test(normalized)) return false;
  const parts = normalized.split('/');
  if (parts.some((p) => p === '..' || p === '')) return false;
  return parts[parts.length - 1].toLowerCase() === CUBISM_CORE_FILENAME;
}

/**
 * 纯 Node + node:zlib 从官方 Cubism SDK for Web ZIP 中提取 live2dcubismcore.min.js。
 * 兼容 Data Descriptor（bit 3）：以 Central Directory 的 compressedSize / uncompressedSize 为准。
 */
export function extractCubismCoreFromZipBuffer(zipBuf: Buffer): Buffer | null {
  if (!Buffer.isBuffer(zipBuf) || zipBuf.length < 22) return null;

  // 从末尾向前查找 End of Central Directory (EOCD)
  const minOffset = Math.max(0, zipBuf.length - 65557);
  let eocdOffset = -1;
  for (let i = zipBuf.length - 22; i >= minOffset; i -= 1) {
    if (zipBuf.readUInt32LE(i) === EOCD_SIGNATURE) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset < 0) return null;

  const entryCount = zipBuf.readUInt16LE(eocdOffset + 10);
  const cdSize = zipBuf.readUInt32LE(eocdOffset + 12);
  const cdOffset = zipBuf.readUInt32LE(eocdOffset + 16);
  if (cdOffset + cdSize > zipBuf.length) return null;

  let ptr = cdOffset;
  const cdEnd = cdOffset + cdSize;
  const candidates: Array<{
    name: string;
    method: number;
    compressedSize: number;
    uncompressedSize: number;
    localHeaderOffset: number;
  }> = [];

  for (let i = 0; i < entryCount && ptr + 46 <= cdEnd; i += 1) {
    if (zipBuf.readUInt32LE(ptr) !== CENTRAL_HEADER_SIGNATURE) return null;
    const method = zipBuf.readUInt16LE(ptr + 10);
    const compressedSize = zipBuf.readUInt32LE(ptr + 20);
    const uncompressedSize = zipBuf.readUInt32LE(ptr + 24);
    const nameLen = zipBuf.readUInt16LE(ptr + 28);
    const extraLen = zipBuf.readUInt16LE(ptr + 30);
    const commentLen = zipBuf.readUInt16LE(ptr + 32);
    const localHeaderOffset = zipBuf.readUInt32LE(ptr + 42);
    const nameStart = ptr + 46;
    const nameEnd = nameStart + nameLen;
    if (nameEnd > cdEnd) return null;

    const name = zipBuf.toString('utf8', nameStart, nameEnd);
    ptr = nameEnd + extraLen + commentLen;

    if (!isSafeCoreEntryName(name)) continue;
    if (uncompressedSize > CUBISM_CORE_MAX_BYTES || compressedSize > CUBISM_CORE_MAX_BYTES) continue;
    candidates.push({ name, method, compressedSize, uncompressedSize, localHeaderOffset });
  }

  // 优先选包含 Core/ 的官方目录路径，其次按最短路径匹配
  candidates.sort((a, b) => {
    const aIsOfficial = /\/core\/live2dcubismcore\.min\.js$/i.test(a.name.replace(/\\/g, '/'));
    const bIsOfficial = /\/core\/live2dcubismcore\.min\.js$/i.test(b.name.replace(/\\/g, '/'));
    if (aIsOfficial !== bIsOfficial) return aIsOfficial ? -1 : 1;
    return a.name.length - b.name.length;
  });

  for (const entry of candidates) {
    const lh = entry.localHeaderOffset;
    if (lh + 30 > zipBuf.length) continue;
    if (zipBuf.readUInt32LE(lh) !== LOCAL_HEADER_SIGNATURE) continue;
    const lhNameLen = zipBuf.readUInt16LE(lh + 26);
    const lhExtraLen = zipBuf.readUInt16LE(lh + 28);
    const dataStart = lh + 30 + lhNameLen + lhExtraLen;
    const dataEnd = dataStart + entry.compressedSize;
    if (dataEnd > zipBuf.length) continue;

    const compressed = zipBuf.subarray(dataStart, dataEnd);
    let extracted: Buffer;
    try {
      if (entry.method === 0) {
        extracted = Buffer.from(compressed);
      } else if (entry.method === 8) {
        extracted = zlib.inflateRawSync(compressed, { maxOutputLength: CUBISM_CORE_MAX_BYTES });
      } else {
        continue;
      }
    } catch {
      continue;
    }

    if (validateCubismCoreBuffer(extracted)) {
      return extracted;
    }
  }

  return null;
}
