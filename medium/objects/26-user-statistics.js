function getUserStatistics(activities){

    let result = [];
    let userData = {};
    const likedSet = new Set();
    const albumSet = new Set();

    
    for (let activity of activities){

        if (!activePlays[activity.userId]){
            activePlays[activity.userId] = {}
        }
        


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
                userData[activity.us