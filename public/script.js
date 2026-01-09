const getParams = () => {
    const params = new URLSearchParams(window.location.search);
    return {
        access_token: params.get('access_token'),
        refresh_token: params.get('refresh_token'),
        error: params.get('error')
    };
};

const params = getParams();
const token = params.access_token;

if (params.error) {
    alert('Authentication error: ' + params.error);
}

if (token) {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('player-section').style.display = 'block';
}

let deviceId = null;

window.onSpotifyWebPlaybackSDKReady = () => {
    if (!token) return;

    const player = new Spotify.Player({
        name: 'Web Sync Player',
        getOAuthToken: cb => { cb(token); },
        volume: 0.5
    });

    // Error handling
    player.addListener('initialization_error', ({ message }) => { console.error(message); });
    player.addListener('authentication_error', ({ message }) => { console.error(message); });
    player.addListener('account_error', ({ message }) => { console.error(message); });
    player.addListener('playback_error', ({ message }) => { console.error(message); });

    // Playback status updates
    player.addListener('player_state_changed', state => {
        if (!state) return;
        updateTrackInfo(state.track_window.current_track);

        // Check if the current device is active
        // But this only triggers if THIS device is playing.
    });

    // Ready
    player.addListener('ready', ({ device_id }) => {
        console.log('Ready with Device ID', device_id);
        deviceId = device_id;
        document.getElementById('connection-status').innerText = 'Connected to Spotify';
        document.getElementById('device-info').innerText = 'Device ID: ' + device_id;

        // Start polling for state from other devices
        checkCurrentPlayback();
        setInterval(checkCurrentPlayback, 5000);
    });

    // Not Ready
    player.addListener('not_ready', ({ device_id }) => {
        console.log('Device ID has gone offline', device_id);
    });

    player.connect();

    document.getElementById('toggle-play').onclick = () => {
        player.togglePlay();
    };

    document.getElementById('transfer-btn').onclick = () => {
        transferPlaybackHere();
    };

    document.getElementById('sync-btn').onclick = () => {
        checkCurrentPlayback();
    };
};

function updateTrackInfo(track) {
    if (!track) return;
    document.getElementById('track-name').innerText = track.name;
    document.getElementById('artist-name').innerText = track.artists.map(a => a.name).join(', ');
    document.getElementById('album-art').src = track.album.images[0].url;
}

// Function to transfer playback to this device
function transferPlaybackHere() {
    if (!deviceId) return;

    fetch('https://api.spotify.com/v1/me/player', {
        method: 'PUT',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            "device_ids": [deviceId],
            "play": true
        })
    }).then(response => {
        if (response.status === 204) {
            console.log('Playback transferred');
        } else {
            console.error('Transfer failed', response);
        }
    });
}

// Check what is playing currently on any device
function checkCurrentPlayback() {
    fetch('https://api.spotify.com/v1/me/player', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
    .then(res => {
        if (res.status === 204) {
            document.getElementById('current-device-name').innerText = 'No active device';
            return null;
        }
        return res.json();
    })
    .then(data => {
        if (!data) return;

        const currentDevice = data.device;
        document.getElementById('current-device-name').innerText = currentDevice.name;

        // If playing on another device, show its track info
        if (currentDevice.id !== deviceId && data.item) {
            updateTrackInfo(data.item);
        }
    });
}
