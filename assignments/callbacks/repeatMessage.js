function repeatMessage(message, times) {
  let count = 0;

  const intervalId = setInterval(() => {
    console.log(message);
    count++;

    if (count >= times) {
      clearInterval(intervalId); // Stop repeating after 'times'
    }
  }, 1000); // Run every 1 second
}

// Example call
repeatMessage("Practice makes perfect!", 3);