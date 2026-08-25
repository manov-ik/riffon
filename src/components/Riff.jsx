import React from "react";

const Riff = ({ item }) => {
  return (
    <div className="h-screen w-full bg-white flex m-auto items-center justify-center flex-col">
      
      <img className="h-[20%]" src={item.artworkUrl100} />
      <div>{item.trackName}</div>
      <a href={item.trackViewUrl}>Link to song</a>
    </div>
  );
};

export default Riff;

// {
//   "wrapperType": "track",
//   "kind": "song",
//   "artistId": 480976476,
//   "collectionId": 1609970851,
//   "trackId": 1609971105,
//   "artistName": "Anirudh Ravichander & Jonita Gandhi",
//   "collectionName": "Arabic Kuthu (From \"Beast\") - Single",
//   "trackName": "Arabic Kuthu (From \"Beast\")",
//   "collectionCensoredName": "Arabic Kuthu (From \"Beast\") - Single",
//   "trackCensoredName": "Arabic Kuthu (From \"Beast\")",
//   "artistViewUrl": "https://music.apple.com/us/artist/anirudh-ravichander/480976476?uo=4",
//   "collectionViewUrl": "https://music.apple.com/us/album/arabic-kuthu-from-beast/1609970851?i=1609971105&uo=4",
//   "trackViewUrl": "https://music.apple.com/us/album/arabic-kuthu-from-beast/1609970851?i=1609971105&uo=4",
//   "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/0b/83/a7/0b83a7a8-4911-221c-4fa1-ecd4ab7e7750/mzaf_4636221010938715732.plus.aac.p.m4a",
//   "artworkUrl30": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/e9/19/b9/e919b921-d5a8-9e9a-8508-3551da375aee/196626458629.jpg/30x30bb.jpg",
//   "artworkUrl60": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/e9/19/b9/e919b921-d5a8-9e9a-8508-3551da375aee/196626458629.jpg/60x60bb.jpg",
//   "artworkUrl100": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/e9/19/b9/e919b921-d5a8-9e9a-8508-3551da375aee/196626458629.jpg/100x100bb.jpg",
//   "collectionPrice": 0.99,
//   "trackPrice": 0.99,
//   "releaseDate": "2022-02-14T12:00:00Z",
//   "collectionExplicitness": "notExplicit",
//   "trackExplicitness": "notExplicit",
//   "discCount": 1,
//   "discNumber": 1,
//   "trackCount": 1,
//   "trackNumber": 1,
//   "trackTimeMillis": 279677,
//   "country": "USA",
//   "currency": "USD",
//   "primaryGenreName": "Tamil",
//   "isStreamable": true
// }
