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