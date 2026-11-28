function getUserStatistics(activities){

    let result = [];
    let userData = {};

    for (let activity of activities){
        if ( !userData[activity.userId]){
            userData[activity.userId] = {
                userId: activity.userId,
                userName: activity.userName,
                totalPlays: 0,
                totalAlbums: 0,
                likedAlbums: 0,
                favoriteArtist: activity.artist
            }
        }

        userData[activity.userId].totalPlays += activity.plays;
        userData[activity.userId].totalAlbums ++
        
    }

    result = Object.values(userData)
    console.log(result[0]);
    console.log(result[1]);
    console.log(result[2]);
    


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
        p