// Variables
let isDoorLocked = true;
let isWindowClosed = true;
let isAlarmOn = true;
let isOwnerInside = true;

// Access rule: ALL must be true
if (isDoorLocked && isWindowClosed && isAlarmOn && isOwnerInside) {
    console.log("Secure");
} else {
    console.log("Unsafe");
}

// Test by changing values
isOwnerInside = false; // Try different states
console.log("Recheck with owner outside:");
console.log(
    isDoorLocked && isWindowClosed && isAlarmOn && isOwnerInside
        ? "Secure"
        : "Unsafe"
);
