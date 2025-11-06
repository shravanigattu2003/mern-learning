function wakeUp(callback) {
  setTimeout(() => {
    console.log("Woke up ");
    callback();
  }, 1000);
}

function brushTeeth(callback) {
  setTimeout(() => {
    console.log("Brushed teeth ");
    callback();
  }, 2000);
}

function eatBreakfast(callback) {
  setTimeout(() => {
    console.log("Ate breakfast ");
    callback();
  }, 3000);
}

function leaveForCollege() {
  setTimeout(() => {
    console.log("Left for college ");
  }, 1000);
}

wakeUp(() => {
  brushTeeth(() => {
    eatBreakfast(() => {
      leaveForCollege();
    });
  });
});