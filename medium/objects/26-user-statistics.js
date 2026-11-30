function getUserStatistics(activities){

    let result = [];
    let userData = {};
    const likedSet = new Set();
    const albumSet = new Set();
    let activePlays = {}

    
    for (let activity of activities){

        if (!activePlays[activity.userId]){
            activePlays[activity.userId] = {}
        }

        if (!activePlays[activity.userId][activity.artist]) {
            activePlays[activity.userId][activity.artist] = 0;
        }
        activePlays[activity.userId][activity.artist] += activity.plays;
        


        if ( !userData[activity.userId]){
            userData[activity.userId] = {
                userId: activity.userId,
                userName: activity.userName,
                totalPlays: 0,
                totalAlbums: 0,
                likedAlbums: 0,
                favoriteArtist: ''
            }
        }

        userData[activity.userId].totalPlays += activity.plays;
        const key = activity.userId + '-' + activity.album;

        if ( !albumSet.has(key)){
            albumSet.add(key);
            userData[activity.userId].totalAlbums ++;
        }
        if ( activity.liked ){
            if (!likedSet.has(key)){
                likedSet.add(key)
                userData[activity.userId].likedAlbums +=1;
            }
            
            userData[activity.userId].favoriteArtist = activity.artist
        }
    }

    for (let userId in activePlays) {
        let maxPlays = 0;

        for (let artist in activePlays[userId]) {
            if (activePlays[userId][artist] > maxPlays) {
                maxPlays = activePlays[userId][artist];
                userData[userId].favoriteArtist = artist;
            }
        }
    }

    result = Object.values(userData)
    return result;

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