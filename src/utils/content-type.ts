export enum ContentType {
  // Text
  PLAIN = 'text/plain',
  HTML = 'text/html',
  CSS = 'text/css',
  CSV = 'text/csv',
  XML_TEXT = 'text/xml',

  // Application
  JSON = 'application/json',
  XML = 'application/xml',
  PDF = 'application/pdf',
  ZIP = 'application/zip',
  GZIP = 'application/gzip',
  JAVASCRIPT = 'application/javascript',
  FORM_URLENCODED = 'application/x-www-form-urlencoded',
  OCTET_STREAM = 'application/octet-stream',

  // Multipart
  FORM_DATA = 'multipart/form-data',

  // Images
  PNG = 'image/png',
  JPEG = 'image/jpeg',
  GIF = 'image/gif',
  SVG = 'image/svg+xml',
  WEBP = 'image/webp',
  ICO = 'image/x-icon',

  // Audio
  MP3 = 'audio/mpeg',
  WAV = 'audio/wav',
  OGG_AUDIO = 'audio/ogg',

  // Video
  MP4 = 'video/mp4',
  MPEG = 'video/mpeg',
  WEBM = 'video/webm'
}