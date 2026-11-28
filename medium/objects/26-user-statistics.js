function getUserStatistics(activities){


}
getUserStatistics([
    {
        userId: 1,
        userName: "Peter",
        album: "The Wall",
        artist: "Pink Floyd",
        plays: 12,
        liked: true
    },
    {
        userId: 2,
        userName: "Maria",
        album: "Master of Puppets",
        artist: "Metallica",
        plays: 8,
        liked: true
    },
    {
        userId: 1,
        userName: "Peter",
        album: "Dark Side of the Moon",
        artist: "Pink Floyd",
        plays: 20,
        liked: false
    },
    {
        userId: 3,
        userName: "Ivan",
        album: "Nevermind",
        artist: "Nirvana",
        plays: 15,
        liked: true
    },
    {
        userId: 2,
        userName: "Maria",
        album: "Ride the Lightning",
        artist: "Metallica",
        plays: 10,
        liked: false
    },
    {
        userId: 1,
        userName: "Peter",
        album: "The Wall",
        artist: "Pink Floyd",
        plays: 5,
        liked: true
    }
]);

// expected output: 
// [
//     {
//         userId: 1,
//         userName: "Peter",
//         totalPlays: 37,
//         totalAlbums: 2,
//         likedAlbums: 1,
//         favoriteArtist: "Pink Floyd"
//     },
//     {
//         userId: 2,
//         userName: "Maria",
//         totalPlays: 18,
//         totalAlbums: 2,
//         likedAlbums: 1,
//         favoriteArtist: "Metallica"
//     },
//     {
//         userId: 3,
//         userName: "Ivan",
//         totalPlays: 15,
//         totalAlbums: 1,
//         likedAlbums: 1,
//         favoriteArtist: "Nirvana"
//     }
// ]