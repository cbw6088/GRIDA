/** 견적 요청 현장 사진 제한 (클라이언트·서버 공용) */
export const MAX_QUOTE_PHOTOS = 5;
/** 브라우저에서 줄인 뒤 한 장의 최대 크기 */
export const MAX_QUOTE_PHOTO_BYTES = 2 * 1024 * 1024;
/** 사진 전체 합계 최대 크기 (serverActions.bodySizeLimit 10mb 안쪽) */
export const MAX_QUOTE_PHOTOS_TOTAL_BYTES = 8 * 1024 * 1024;
/** 줄일 때 긴 변 최대 픽셀 */
export const QUOTE_PHOTO_MAX_EDGE = 1600;

export const quotePhotoTypes = ["image/jpeg", "image/png", "image/webp"] as const;

export function isQuotePhotoType(type: string) {
  return quotePhotoTypes.some((allowed) => allowed === type);
}
