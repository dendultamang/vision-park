async function checkForUpdates() {
    try {
        const response = await fetch('http://127.0.0.1:8000/get_latest_license_plate/');
        if (!response.ok) {
            console.error('Network response was not ok:', response.statusText);
            return; // Exit the function if the response is not OK
        }
        
        const data = await response.json();
        if (data.status === 'success') {
            if (data.license_plate) {
                console.log('License plate detected: ' + data.license_plate);
                // Optionally update the UI or perform other actions
            }
        } else {
            console.log('No new data or error:', data.message);
        }
    } catch (error) {
        console.error('Error fetching updates:', error);
    }
}

// Poll every 5 seconds
setInterval(checkForUpdates, 5000);
