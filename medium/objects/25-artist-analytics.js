function getArtistAnalytics(albums) {

    let artistObj = {};
    let result = [];
    
    

    for ( let album of albums){
        
        if ( !artistObj[album.artist]){
            artistObj[album.artist] = {
                artist: album.artist,
                totalAlbums: 0,
                likedAlbums: album.year,
                totalTracks: 0,
                totalDuration: 0,
                latestAlbumYear: album.year

            }
        }
        artistObj[album.artist].totalAlbums += 1;
        artistObj[album.artist].totalTracks += album.tracks.length;
        artistObj[album.artist].totalDuration += album.tracks.reduce((acc, track) => acc + track.duration, 0)
        
        if ( album.liked){
                artistObj[album.artist].likedAlbums += 1;
            } 
        if (album.year > artistObj[album.artist].latestAlbumYear) {
            artistObj[album.artist].latestAlbumYear = album.year
            }
        
        }
        
       
        result = Object.values(artistObj)
    
    return result
    
    



}
getArtistAnalytics([
    {
        id: 1,
        title: "The Wall",
        artist: "Pink Floyd",
        year: 1979,
        liked: true,
        tracks: [
            { title: "Mother", duration: 330 },
            { title: "Hey You", duration: 280 }
        ]
    },
    {
        id: 2,
        title: "Dark Side of the Moon",
        artist: "Pink Floyd",
        year: 1973,
        liked: false,
        tracks: [
            { title: "Time", duration: 420 },
            { title: "Money", duration: 380 }
        ]
    },
    {
        id: 3,
        title: "Master of Puppets",
        artist: "Metallica",
        year: 1986,
        liked: true,
        tracks: [
            { title: "Battery", duration: 312 },
            { title: "Master of Puppets", duration: 515 }
        ]
    },
    {
        id: 4,
        title: "Ride the Lightning",
        artist: "Metallica",
        year: 1984,
        liked: false,
        tracks: [
            { title: "Fade to Black", duration: 417 }
        ]
    },
    {
        id: 5,
        title: "Nevermind",
        artist: "Nirvana",
        year: 1991,
        liked: true,
        tracks: [
            { title: "Smells Like Teen Spirit", duration: 301 }
        ]
    }
]);

// Изисквания
// За всеки изпълнител трябва да изчислиш:
// 1. artist – име на изпълнителя.
// 2. totalAlbums – общ брой албуми.
// 3. likedAlbums – брой харесани албуми.
// 4. totalTracks – общ брой песни.
// 5. totalDuration – обща продължителност на всички песни.
// 6. latestAlbumYear – годината на най-новия албум.
// Резултатът трябва да бъде масив от обекти.

// Expected output:
// [
//     {
//         artist: "Pink Floyd",
//         totalAlbums: 2,
//         likedAlbums: 1,
//         totalTracks: 4,
//         totalDuration: 1410,
//         latestAlbumYear: 1979
//     },
//     {
//         artist: "Metallica",
//         totalAlbums: 2,
//         likedAlbums: 1,
//         totalTracks: 3,
//         totalDuration: 1244,
//         latestAlbumYear: 1986
//     },
//     {
//         artist: "Nirvana",
//         totalAlbums: 1,
//         likedAlbums: 1,
//         totalTracks: 1,
//         totalDuration: 301,
//         latestAlbumYear: 1991
//     }
// ]