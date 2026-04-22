// (function (xhr) {

//   var XHR = XMLHttpRequest.prototype;

//   var open = XHR.open;
//   var send = XHR.send;

//   XHR.open = function (method, url) {
//       this._method = method;
//       this._url = url;
//       return open.apply(this, arguments);
//   };

//   XHR.send = function (postData) {
//       this.addEventListener('load', function () {
//           if (this._url && this._url.includes('youtube.com/api/timedtext')) {
//             window.postMessage({ type: 'xhr', name: 'timedtext', data: this.response }, '*');  // send to content script
//           }
//       });
//       return send.apply(this, arguments);
//   };
// })(XMLHttpRequest);

// const { fetch: origFetch } = window;
// window.fetch = async (...args) => {
//   const response = await origFetch(...args);
//   let url = '';
//   if (args.length && args[0] && args[0].url) {
//     url = args[0].url;
//   }

//   if (url && url.includes('youtube.com/youtubei/v1/next')) {
//     response
//       .clone()
//       .json() // maybe json(), text(), blob()
//       .then(data => {
//         window.postMessage({ type: 'fetch', name: 'comment', data: data }, '*');  // send to content script
//         //window.postMessage({ type: 'fetch', data: URL.createObjectURL(data) }, '*'); // if a big media file, can createObjectURL before send to content script
//       })
//       .catch(err => console.error(err));
//   }
//   return response;
// };

if (origin === 'https://partner.us.tiktokshop.com') {
  window.postMessage(JSON.stringify({
    app_id: window.__TTSPC_APP_ENVS__?.app_id,
    type: 'PBTransferAccountInfoParam',
  }), '*');
} else {
  window.postMessage({ type: 'getWindowData', name: 'accountInfoParam', data: window._accountInfoParam }, '*');
}
