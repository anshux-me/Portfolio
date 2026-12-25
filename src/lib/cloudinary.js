const CLOUD_NAME = (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '').trim();
const SRCSET_WIDTHS = [400, 800, 1600, 2400];

const tagCache = new Map();
const inflightRequests = new Map();

export function hasCloudinaryConfig() {
  return Boolean(CLOUD_NAME);
}

export function buildCloudinaryUrl(resource, width = 800) {
  if (!CLOUD_NAME || !resource?.public_id) return '';
  const versionPart = resource.version ? `v${resource.version}/` : '';
  const formatPart = resource.format ? `.${resource.format}` : '';
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,c_limit,w_${width}/${versionPart}${resource.public_id}${formatPart}`;
}

export function buildCloudinarySrcSet(resource) {
  if (!CLOUD_NAME || !resource?.public_id) return '';
  return SRCSET_WIDTHS.map((w) => `${buildCloudinaryUrl(resource, w)} ${w}w`).join(', ');
}

function normalizeResource(item, fallbackAlt) {
  const width = Number(item.width) || 1600;
  const height = Number(item.height) || 1067;
  const alt =
    item?.context?.custom?.alt ||
    item?.context?.custom?.caption ||
    item?.public_id?.split('/').pop()?.replace(/[-_]+/g, ' ') ||
    fallbackAlt;

  return {
    id: item.asset_id || item.public_id,
    public_id: item.public_id,
    version: item.version,
    format: item.format,
    width,
    height,
    alt,
    caption: item?.context?.custom?.caption || '',
    src: buildCloudinaryUrl(item, 800),
    srcSet: buildCloudinarySrcSet(item),
    thumbSrc: buildCloudinaryUrl(item, 400),
  };
}

export async function fetchPlacePhotos(tag, placeName = 'Travel photo', { force = false } = {}) {
  if (!tag) {
    return { status: 'empty', photos: [], error: null };
  }

  if (!CLOUD_NAME) {
    return { status: 'unconfigured', photos: [], error: null };
  }

  if (!force && tagCache.has(tag)) {
    return tagCache.get(tag);
  }

  if (!force && inflightRequests.has(tag)) {
    return inflightRequests.get(tag);
  }

  const url = `https://res.cloudinary.com/${CLOUD_NAME}/image/list/${encodeURIComponent(tag)}.json`;

  const request = fetch(url)
    .then(async (res) => {
      if (res.status === 404) {
        const result = { status: 'empty', photos: [], error: null };
        tagCache.set(tag, result);
        return result;
      }
      if (!res.ok) {
        throw new Error(`Could not load photos (${res.status})`);
      }
      const data = await res.json();
      const raw = Array.isArray(data?.resources) ? data.resources : [];
      const photos = raw.map((item, idx) =>
        normalizeResource(item, `${placeName} photo ${idx + 1}`),
      );
      const result = {
        status: photos.length > 0 ? 'ready' : 'empty',
        photos,
        error: null,
      };
      tagCache.set(tag, result);
      return result;
    })
    .catch((err) => {
      return {
        status: 'error',
        photos: [],
        error: err instanceof Error ? err.message : 'Unable to reach photo archive.',
      };
    })
    .finally(() => {
      inflightRequests.delete(tag);
    });

  inflightRequests.set(tag, request);
  return request;
}
