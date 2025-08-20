document.addEventListener('DOMContentLoaded', () => {
    // Get all the HTML elements we need to interact with
    const display = document.getElementById('display');
    const startPauseBtn = document.getElementById('startPauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const lapBtn = document.getElementById('lapBtn');
    const lapsList = document.getElementById('laps');

    // Variables to hold our stopwatch state
    let milliseconds = 0;
    let timerId;
    let isRunning = false;

    // This function updates the display every 10 milliseconds
    function updateDisplay() {
        milliseconds += 10;
        
        // Convert milliseconds to minutes, seconds, and hundredths
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const hundredths = Math.floor((milliseconds % 1000) / 10);
        
        // Pad with leading zeros to make the time look neat
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(seconds).padStart(2, '0');
        const formattedHundredths = String(hundredths).padStart(2, '0');
        
        // Update the display text
        display.textContent = `${formattedMinutes}:${formattedSeconds}:${formattedHundredths}`;
    }

    // Handles the start/pause button click
    function handleStartPause() {
        if (isRunning) {
            // If it's running, pause it
            clearInterval(timerId);
            startPauseBtn.textContent = 'Start';
            startPauseBtn.classList.replace('stop', 'start');
            isRunning = false;
        } else {
            // If it's paused, start it
            timerId = setInterval(updateDisplay, 10);
            startPauseBtn.textContent = 'Pause';
            startPauseBtn.classList.replace('start', 'stop');
            isRunning = true;
        }
    }

    // Handles the reset button click
    function handleReset() {
        clearInterval(timerId);
        isRunning = false;
        milliseconds = 0;
        display.textContent = '00:00:00';
        startPauseBtn.textContent = 'Start';
        startPauseBtn.classList.replace('stop', 'start');
        lapsList.innerHTML = '';
    }

    // Handles the lap button click
    function handleLap() {
        if (isRunning) {
            const lapItem = document.createElement('li');
            
            // Format the current time for the lap entry
            const totalSeconds = Math.floor(milliseconds / 1000);
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            const hundredths = Math.floor((milliseconds % 1000) / 10);
            
            const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(hundredths).padStart(2, '0')}`;
            
            lapItem.textContent = `Lap ${lapsList.children.length + 1}: ${formattedTime}`;
            
            lapsList.prepend(lapItem);
        }
    }

    // Set up the event listeners
    startPauseBtn.addEventListener('click', handleStartPause);
    resetBtn.addEventListener('click', handleReset);
    lapBtn.addEventListener('click', handleLap);
});