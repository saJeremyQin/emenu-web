// CloudFront Function (cloudfront-js-2.0), runs on every viewer request before the cache.
// 1. www.emenu.au/...  -> 301 redirect to emenu.au/... (one main address).
//    Other hosts (e.g. dxxxx.cloudfront.net while testing) are served normally.
// 2. /privacy or /privacy/ -> /privacy.html (S3 only finds exact file names, and Next exports privacy.html)
var MAIN_HOST = 'emenu.au';
var WWW_HOST = 'www.' + MAIN_HOST;

function handler(event) {
  var request = event.request;
  var host = request.headers.host ? request.headers.host.value : '';

  if (host === WWW_HOST) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: { location: { value: 'https://' + MAIN_HOST + request.uri } },
    };
  }

  var uri = request.uri;

  // "/" is left alone: default_root_object serves index.html.
  if (uri.length > 1 && uri.charAt(uri.length - 1) === '/') {
    uri = uri.slice(0, -1);
  }

  // No dot in the last path segment means a page, not a file (.js, .css, .svg, .txt).
  var lastSegment = uri.substring(uri.lastIndexOf('/') + 1);
  if (uri !== '/' && lastSegment.indexOf('.') === -1) {
    uri = uri + '.html';
  }

  request.uri = uri;
  return request;
}
